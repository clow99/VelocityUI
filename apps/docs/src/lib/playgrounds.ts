// Only expose options supported by the npm version in release.ts.
export const playgrounds = ['button', 'input', 'select', 'dialog', 'table'] as const
export type PlaygroundKind = typeof playgrounds[number]

export function isPlayground(slug: string): slug is PlaygroundKind {
  return playgrounds.some(kind => kind === slug)
}

export const sizes = ['sm', 'md', 'lg'] as const
export const variants = ['primary', 'secondary', 'outline', 'ghost', 'danger'] as const
export const fieldStates = ['default', 'error', 'disabled'] as const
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

export interface Settings {
  size: typeof sizes[number]
  variant: typeof variants[number]
  state: typeof fieldStates[number]
  disabled: boolean
  loading: boolean
  required: boolean
  floatingLabel: boolean
  closeOnOverlayClick: boolean
  striped: boolean
  bordered: boolean
}

export const defaults: Settings = {
  size: 'md', variant: 'primary', state: 'default', disabled: false, loading: false,
  required: false, floatingLabel: false, closeOnOverlayClick: true, striped: false, bordered: false,
}

export const toggles = {
  button: { disabled: 'Disabled', loading: 'Loading' },
  input: { required: 'Required', floatingLabel: 'Floating label' },
  select: { required: 'Required' },
  dialog: { closeOnOverlayClick: 'Close on backdrop' },
  table: { striped: 'Striped', bordered: 'Bordered' },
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
  }
}

function attributes(props: Record<string, string | boolean | undefined>) {
  return Object.entries(props).flatMap(([name, value]) => {
    if (value === undefined || (value === false && name !== 'closeOnOverlayClick')) return []
    if (typeof value === 'boolean') return [value ? name : name + '={false}']
    return [name + '=' + JSON.stringify(value)]
  })
}

function literalRows(rows: Record<string, string>[]) {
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
    case 'input':
      return start + `import { Input } from '@velocityuikit/velocityui'

export default function Example() {
  return (
    <Input
      ${attrs.join('\n      ')}
    />
  )
}`
    case 'select':
      return start + `import { Select } from '@velocityuikit/velocityui'

const countries = [
${literalRows(countries)}
]

export default function Example() {
  return (
    <Select
      ${attrs.join('\n      ')}
      options={countries}
    />
  )
}`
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
