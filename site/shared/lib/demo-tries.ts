import type { DemoPreset } from '../i18n/translations/en/demo'

// The Try it bar: each button prepares one case; the playground resets the
// example first and then runs its main action. Copied files never include it.
type Try = (element: HTMLElement) => void

const choose =
  (selector: string, value: string): Try =>
  element => {
    const field = element.querySelector<HTMLInputElement | HTMLSelectElement>(selector)!
    field.value = value
    field.dispatchEvent(new Event('input', { bubbles: true }))
    field.dispatchEvent(new Event('change', { bubbles: true }))
  }

export const tries: Partial<Record<DemoPreset, Record<string, Try>>> = {
  save: {
    'Long name': choose('input', 'Maximiliana Featherstonehaugh'),
  },
  position: {
    'Top center': choose('[data-position]', 'top-center'),
    'Right to left': choose('[data-direction]', 'rtl'),
  },
  stream: {
    'One at a time': choose('[data-visible-limit]', '1'),
  },
  task: {
    'Failed export': choose('[data-task-outcome]', 'error'),
  },
}
