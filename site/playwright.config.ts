import { defineConfig } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { project } from './shared/lib/project.mjs'
const config = JSON.parse(readFileSync(new URL('./project.config.json', import.meta.url), 'utf8'))
const requested = Number(process.env.PACKAGE_SITE_TEST_PORT ?? config.dev?.testPort ?? 4338)
if (!Number.isInteger(requested) || requested < 1024 || requested > 65535)
  throw new Error('PACKAGE_SITE_TEST_PORT must be an integer between 1024 and 65535')
const origin = `http://127.0.0.1:${requested}`
// Projects split the suite by measured time so CI can run them as parallel
// jobs (`--project=<name>`); locally `playwright test` still runs all three.
// Measured on 2026-11-05: files (copied examples) ≈ 110 s, scenarios ≈ 115 s, site ≈ 85 s.
const scenarioFiles = /(power|controls|open-state-a11y)\.spec\.ts$/
const browsers = ['chromium', 'firefox', 'webkit'] as const

export default defineConfig({
  testDir: './e2e',
  workers: 1,
  timeout: 60000,
  use: { baseURL: origin + project.base },
  // Each time-balanced group runs in the family's three engines, all from the
  // pinned @playwright/test: projects are named <group>-<browser>.
  projects: browsers.flatMap(browserName => [
    {
      name: `files-${browserName}`,
      testMatch: /examples\.spec\.ts$/,
      grep: /copied/,
      use: { browserName },
    },
    {
      name: `scenarios-${browserName}`,
      testMatch: [/examples\.spec\.ts$/, scenarioFiles],
      grepInvert: /copied/,
      use: { browserName },
    },
    {
      name: `site-${browserName}`,
      testIgnore: [/examples\.spec\.ts$/, scenarioFiles],
      use: { browserName },
    },
  ]),
  webServer: {
    command: `bun run --cwd landing preview --host 127.0.0.1 --port ${requested} --ignore-lock`,
    url: origin + project.base,
    reuseExistingServer: false,
  },
})
