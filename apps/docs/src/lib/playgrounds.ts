// Only expose options supported by the npm version in release.ts.
export const playgrounds = [
  'button', 'input', 'select', 'dialog', 'table', 'tabs', 'badge', 'avatar',
  'progress', 'checkbox', 'switch', 'textarea', 'slider', 'radiogroup',
] as const
export type PlaygroundKind = typeof playgrounds[number]

export function isPlayground(slug: string): slug is PlaygroundKind {
  return playgrounds.some(kind => kind === slug)
}

const controls = {
  size: ['Size', ['sm', 'md', 'lg']],
  variant: ['Variant', ['primary', 'secondary', 'outline', 'ghost', 'danger']],
  state: ['State', ['default', 'error', 'disabled']],
  tabStyle: ['Variant', ['underline', 'pills', 'boxed']],
  badgeColor: ['Variant', ['default', 'info', 'success', 'warning', 'danger', 'primary']],
  animation: ['Animation', ['none', 'pulse', 'shine']],
  shape: ['Shape', ['circle', 'square']],
  presence: ['Status', ['online', 'away', 'offline', 'none']],
  color: ['Variant', ['primary', 'success', 'warning', 'danger']],
  orientation: ['Layout', ['vertical', 'horizontal']],
} as const

export const choices = {
  button: ['variant', 'size'],
  input: ['state', 'size'],
  select: ['state', 'size'],
  dialog: ['size'],
  table: ['size'],
  tabs: ['tabStyle'],
  badge: ['badgeColor', 'size', 'animation'],
  avatar: ['shape', 'size', 'presence'],
  progress: ['color', 'size'],
  checkbox: ['size'],
  switch: ['size'],
  textarea: ['state', 'size'],
  slider: ['size'],
  radiogroup: ['orientation', 'size'],
} as const satisfies Record<PlaygroundKind, readonly (keyof typeof controls)[]>

export { controls }
export const progressValues = Array.from({ length: 11 }, (_, i) => i * 10)
export const plans = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'annual', label: 'Annual' },
]
export const projectTabs = [
  { value: 'tasks', label: 'Tasks', children: '3 tasks left before launch.' },
  { value: 'files', label: 'Files', children: '2 files shared with the team.' },
  { value: 'team', label: 'Team', children: 'Maya and Sam have edit access.' },
]
export const countries = [
  { value: 'us', label: 'United States' },
  { value: 'ca', label: 'Canada' },
  { value: 'gb', label: 'United Kingdom' },
]
export const members = [
  { name: 'Alice Brown', role: 'Engineer', status: 'Active', joined: '2022-03' },
  { name: 'Bob Chen', role: 'Designer', status: 'Inactive', joined: '2021-07' },
  { name: 'Carol Davis', role: 'Manager', status: 'Active', joined: '2020-11' },
  { name: 'Dan Evans', role: 'Engineer', status: 'Active', joined: '2023-01' },
]

export type Settings = {
  [K in keyof typeof controls]: typeof controls[K][1][number]
} & {
  disabled: boolean
  loading: boolean
  required: boolean
  floatingLabel: boolean
  closeOnOverlayClick: boolean
  striped: boolean
  bordered: boolean
  dot: boolean
  showValue: boolean
  amount: number
  description: boolean
  disableTeam: boolean
}

export const defaults: Settings = {
  size: 'md', variant: 'primary', state: 'default', disabled: false, loading: false,
  required: false, floatingLabel: false, closeOnOverlayClick: true, striped: false, bordered: false,
  tabStyle: 'underline', disableTeam: false, badgeColor: 'success', animation: 'none', dot: true,
  presence: 'online', shape: 'circle', color: 'primary', amount: 70, showValue: true,
  orientation: 'vertical', description: true,
}

export const toggles = {
  button: { disabled: 'Disabled', loading: 'Loading' },
  input: { required: 'Required', floatingLabel: 'Floating label' },
  select: { required: 'Required' },
  dialog: { closeOnOverlayClick: 'Close on backdrop' },
  table: { striped: 'Striped', bordered: 'Bordered' },
  tabs: { disableTeam: 'Disable Team tab' },
  badge: { dot: 'Status dot' },
  avatar: {},
  progress: { showValue: 'Show value' },
  checkbox: { description: 'Description', disabled: 'Disabled' },
  switch: { description: 'Description', disabled: 'Disabled' },
  textarea: { required: 'Required' },
  slider: { showValue: 'Show value', disabled: 'Disabled' },
  radiogroup: { required: 'Required' },
}

export function tabItems(disableTeam: boolean) {
  return projectTabs.map(item => disableTeam && item.value === 'team' ? { ...item, disabled: true } : item)
}

export const badgeLabels = {
  default: 'Draft', info: 'In review', success: 'Published', warning: 'Pending', danger: 'Failed', primary: 'Featured',
}

// The rendered controls and the TSX serializer use the same primitive props.
export function playgroundProps(s: Settings) {
  const field = {
    size: s.size, fullWidth: true, required: s.required, disabled: s.state === 'disabled',
  }
  return {
    button: { variant: s.variant, size: s.size, disabled: s.disabled, loading: s.loading },
    input: {
      label: 'Email address', type: 'email', placeholder: 'you@example.com', ...field,
      floatingLabel: s.floatingLabel,
      error: s.state === 'error' ? 'Enter a valid email address.' : undefined,
    },
    select: {
      label: 'Country', placeholder: 'Select a country', ...field,
      error: s.state === 'error' ? 'Choose a country.' : undefined,
    },
    dialog: {
      title: 'Confirm deletion', description: 'This action cannot be undone.',
      size: s.size, closeOnOverlayClick: s.closeOnOverlayClick,
    },
    table: { size: s.size, striped: s.striped, bordered: s.bordered },
    tabs: { variant: s.tabStyle },
    badge: { variant: s.badgeColor, size: s.size, animation: s.animation, dot: s.dot },
    avatar: {
      name: 'Maya Chen', size: s.size, shape: s.shape,
      status: s.presence === 'none' ? undefined : s.presence,
    },
    progress: { label: 'Storage used', value: s.amount, size: s.size, variant: s.color, showValue: s.showValue },
    checkbox: {
      label: 'Weekly digest', size: s.size, disabled: s.disabled,
      description: s.description ? 'Get a summary every Monday.' : undefined,
    },
    switch: {
      label: 'Notifications', size: s.size, disabled: s.disabled,
      description: s.description ? 'Notify me when someone replies.' : undefined,
    },
    textarea: {
      label: 'Feedback', rows: 3, placeholder: 'What could we improve?', ...field,
      error: s.state === 'error' ? 'Add a few more details.' : undefined,
    },
    slider: { label: 'Volume', size: s.size, step: 5, showValue: s.showValue, disabled: s.disabled },
    radiogroup: {
      label: 'Billing cycle', name: 'billing-cycle', size: s.size, orientation: s.orientation, required: s.required,
    },
  }
}

function attributes(props: Record<string, string | boolean | number | undefined>) {
  return Object.entries(props).flatMap(([name, value]) => {
    if (value === undefined || (value === false && name !== 'closeOnOverlayClick')) return []
    if (typeof value === 'boolean') return [value ? name : name + '={false}']
    if (typeof value === 'number') return [name + '={' + value + '}']
    return [name + '=' + JSON.stringify(value)]
  })
}

function literalRows(rows: Record<string, string | boolean>[]) {
  return rows.map(row => {
    const fields = Object.entries(row).map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
    return `  { ${fields.join(', ')} },`
  }).join('\n')
}

export function playgroundSource(kind: PlaygroundKind, settings: Settings) {
  const attrs = attributes(playgroundProps(settings)[kind])
  const start = "'use client'\n\n"
  switch (kind) {
    case 'button':
      return start + `import { Button } from '@velocityuikit/velocityui'

export default function Example() {
  return <Button ${attrs.join(' ')}>Continue</Button>
}`
    case 'badge':
      return start + `import { Badge } from '@velocityuikit/velocityui'

export default function Example() {
  return <Badge ${attrs.join(' ')}>${badgeLabels[settings.badgeColor]}</Badge>
}`
    case 'checkbox':
    case 'switch':
    case 'progress':
    case 'avatar':
    case 'textarea':
    case 'input': {
      const name = kind[0].toUpperCase() + kind.slice(1)
      return start + `import { ${name} } from '@velocityuikit/velocityui'

export default function Example() {
  return (
    <${name}
      ${attrs.join('\n      ')}
    />
  )
}`
    }
    case 'slider':
      return start + `import { useState } from 'react'
import { Slider } from '@velocityuikit/velocityui'

export default function Example() {
  const [volume, setVolume] = useState(65)
  return (
    <Slider
      ${attrs.join('\n      ')}
      value={volume}
      onChange={setVolume}
    />
  )
}`
    case 'tabs':
      return start + `import { Tabs } from '@velocityuikit/velocityui'

const items = [
${literalRows(tabItems(settings.disableTeam))}
]

export default function Example() {
  return <Tabs ${attrs.join(' ')} items={items} />
}`
    case 'radiogroup':
    case 'select': {
      const name = kind === 'select' ? 'Select' : 'RadioGroup'
      return start + `import { ${name} } from '@velocityuikit/velocityui'

const options = [
${literalRows(kind === 'select' ? countries : plans)}
]

export default function Example() {
  return (
    <${name}
      ${attrs.join('\n      ')}
      options={options}
    />
  )
}`
    }
    case 'dialog':
      return start + `import { useState } from 'react'
import { Button, Dialog } from '@velocityuikit/velocityui'

export default function Example() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog
        open={open}
        onClose={close}
        ${attrs.join('\n        ')}
      >
        <Dialog.Body>Delete this project and its files?</Dialog.Body>
        <Dialog.Footer>
          <Button variant="ghost" onClick={close}>Cancel</Button>
          <Button variant="danger" onClick={close}>Delete</Button>
        </Dialog.Footer>
      </Dialog>
    </>
  )
}`
    case 'table':
      return start + `import { useState } from 'react'
import { Table } from '@velocityuikit/velocityui'

const members = [
${literalRows(members)}
]

export default function Example() {
  const [key, setKey] = useState<keyof typeof members[number] | ''>('')
  const [dir, setDir] = useState<'asc' | 'desc'>('asc')
  const rows = [...members].sort((a, b) =>
    key ? a[key].localeCompare(b[key]) * (dir === 'asc' ? 1 : -1) : 0
  )

  return (
    <Table
      ${attrs.join('\n      ')}
      columns={[
        { key: 'name', header: 'Name', sortable: true },
        { key: 'role', header: 'Role', sortable: true },
        { key: 'status', header: 'Status' },
        { key: 'joined', header: 'Joined', sortable: true },
      ]}
      data={rows}
      sortKey={key}
      sortDir={dir}
      onSort={(column, direction) => {
        if (column !== 'name' && column !== 'role' && column !== 'joined') return
        setKey(column)
        setDir(direction)
      }}
    />
  )
}`
  }
}
