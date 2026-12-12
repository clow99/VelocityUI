'use client'

import { Alert, Avatar, Button, Card, Dialog, Divider, Input, RadioGroup, Select, Switch, Tabs, Title } from '@velocityuikit/velocityui'
import { useState } from 'react'

function AccountTab({ onSave, loading }: { onSave: () => void; loading: boolean }) {
  const [saved, setSaved] = useState({
    first: 'Alice', last: 'Johnson', email: 'alice@example.com', username: '@alicejohnson',
    timezone: 'UTC−05:00 Eastern Time', language: 'en', square: false,
  })
  const [draft, setDraft] = useState(saved)
  const change = (field: keyof typeof saved) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setDraft({ ...draft, [field]: event.target.value })

  return (
    <Card variant="bordered">
      <Card.Header>
        <h2 className="text-sm font-semibold text-vui-text">Profile Information</h2>
        <p className="mt-0.5 text-xs text-vui-text-muted">
          Update your name, email, and preferences.
        </p>
      </Card.Header>
      <Card.Body>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <Avatar size="xl" name={draft.first + ' ' + draft.last} shape={draft.square ? 'square' : 'circle'} />
            <div className="flex flex-col gap-1">
              <Button size="sm" variant="outline" onClick={() => setDraft({ ...draft, square: !draft.square })}>
                Use {draft.square ? 'round' : 'square'} avatar
              </Button>
            </div>
          </div>
          <Divider />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="First name" value={draft.first} onChange={change('first')} fullWidth />
            <Input label="Last name" value={draft.last} onChange={change('last')} fullWidth />
          </div>
          <Input label="Email" type="email" value={draft.email} onChange={change('email')} fullWidth />
          <Input label="Username" value={draft.username} onChange={change('username')} fullWidth hint="Used in your public profile URL" />
          <Select label="Timezone" fullWidth value={draft.timezone} onChange={change('timezone')}>
            <option>UTC−05:00 Eastern Time</option>
            <option>UTC−06:00 Central Time</option>
            <option>UTC−07:00 Mountain Time</option>
            <option>UTC−08:00 Pacific Time</option>
          </Select>
          <RadioGroup
            name="language"
            label="Language"
            orientation="horizontal"
            value={draft.language}
            onChange={language => setDraft({ ...draft, language })}
            options={[
              { value: 'en', label: 'English' },
              { value: 'es', label: 'Español' },
              { value: 'fr', label: 'Français' },
              { value: 'de', label: 'Deutsch' },
            ]}
          />
        </div>
      </Card.Body>
      <Card.Footer>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDraft(saved)}>Cancel</Button>
          <Button onClick={() => { setSaved(draft); onSave() }} loading={loading}>
            {loading ? 'Saving...' : 'Save changes'}
          </Button>
        </div>
      </Card.Footer>
    </Card>
  )
}

function NotificationsTab({ onSave, loading }: { onSave: () => void; loading: boolean }) {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    marketing: true,
    weekly: false,
  })

  return (
    <Card variant="bordered">
      <Card.Header>
        <h2 className="text-sm font-semibold text-vui-text">Notification Preferences</h2>
        <p className="mt-0.5 text-xs text-vui-text-muted">
          Choose how and when you&apos;d like to be notified.
        </p>
      </Card.Header>
      <Card.Body>
        <div className="flex flex-col divide-y divide-vui-border">
          {[
            { key: 'email' as const, label: 'Email notifications', description: 'Receive updates and alerts via email' },
            { key: 'push' as const, label: 'Push notifications', description: 'Browser and mobile push alerts' },
            { key: 'marketing' as const, label: 'Marketing emails', description: 'Product news, tips, and promotions' },
            { key: 'weekly' as const, label: 'Weekly digest', description: 'A summary of activity every Monday' },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
              <div>
                <p className="text-sm font-medium text-vui-text">{item.label}</p>
                <p className="text-xs text-vui-text-muted">{item.description}</p>
              </div>
              <Switch
                aria-label={item.label}
                checked={notifications[item.key]}
                onChange={(e) =>
                  setNotifications((prev) => ({ ...prev, [item.key]: e.target.checked }))
                }
              />
            </div>
          ))}
        </div>
      </Card.Body>
      <Card.Footer>
        <div className="flex justify-end">
          <Button onClick={onSave} loading={loading}>
            {loading ? 'Saving...' : 'Save preferences'}
          </Button>
        </div>
      </Card.Footer>
    </Card>
  )
}

function SecurityTab() {
  const [enabled, setEnabled] = useState(false)
  const [result, setResult] = useState<'error' | 'success'>()
  return (
    <div className="flex flex-col gap-4">
      <Card>
        <Card.Header>
          <h2 className="text-sm font-semibold">Change demo password</h2>
          <p className="text-xs text-vui-text-muted">Use fictional text. These fields only demonstrate validation.</p>
        </Card.Header>
        <Card.Body>
          <form autoComplete="off" className="flex flex-col gap-4" onSubmit={event => {
            event.preventDefault()
            const form = event.currentTarget
            const data = new FormData(form)
            if (data.get('new') !== data.get('repeat')) return setResult('error')
            form.reset()
            setResult('success')
          }} onChange={() => setResult(undefined)}>
            <Input label="New password" type="password" name="new" autoComplete="new-password" required minLength={8} fullWidth hint="At least 8 characters" />
            <Input label="Confirm new password" type="password" name="repeat" autoComplete="new-password" required minLength={8} fullWidth
              error={result === 'error' ? 'Passwords do not match.' : undefined} />
            {result === 'success' && <Alert variant="success">The passwords match. No password was saved.</Alert>}
            <Button type="submit" className="self-end">Check passwords</Button>
          </form>
        </Card.Body>
      </Card>
      <Card>
        <Card.Body>
          <Switch label="Two-factor authentication" description="Preview the enabled state in this demo."
            checked={enabled} onChange={event => setEnabled(event.target.checked)} />
        </Card.Body>
      </Card>
    </div>
  )
}

function DangerTab() {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [complete, setComplete] = useState(false)

  const handleDelete = () => {
    setDeleting(true)
    setTimeout(() => {
      setDeleting(false)
      setComplete(true)
      setConfirmOpen(false)
    }, 1500)
  }

  if (complete) return <Alert variant="success">Simulation complete. No account or data was deleted.</Alert>

  return (
    <Card variant="bordered">
      <Card.Header>
        <h2 className="text-sm font-semibold text-red-600">Danger Zone</h2>
        <p className="mt-0.5 text-xs text-vui-text-muted">
          Try the confirmation dialog with a fictional account.
        </p>
      </Card.Header>
      <Card.Body>
        <div className="flex flex-col gap-4">
          <Alert variant="warning">
            This demo simulates account deletion. Your data stays untouched.
          </Alert>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-vui-border px-4 py-3">
            <div>
              <p className="text-sm font-medium text-vui-text">Delete account</p>
              <p className="text-xs text-vui-text-muted">Review what would be removed.</p>
            </div>
            <Button variant="danger" size="sm" onClick={() => setConfirmOpen(true)}>
              Delete account
            </Button>
          </div>
        </div>
      </Card.Body>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Delete account"
        description="Simulate deleting this demo account?"
        size="sm"
      >
        <Dialog.Body>
          <Alert variant="danger">
            Deleting an account would also remove its projects, settings and history.
          </Alert>
        </Dialog.Body>
        <Dialog.Footer>
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" loading={deleting} onClick={handleDelete}>
              {deleting ? 'Simulating...' : 'Simulate deletion'}
            </Button>
          </div>
        </Dialog.Footer>
      </Dialog>
    </Card>
  )
}

export default function SettingsExamplePage() {
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSave = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    }, 1000)
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Title as="h1" size="xl">
          Account settings
        </Title>
        <p className="mt-2 text-vui-text-muted">
          Update your profile, notification preferences and security settings.
        </p>
      </div>

      {saved && <Alert variant="success">Settings saved successfully.</Alert>}

      <Tabs
        defaultValue="account"
        items={[
          { value: 'account', label: 'Account', children: <AccountTab onSave={handleSave} loading={loading} /> },
          { value: 'notifications', label: 'Notifications', children: <NotificationsTab onSave={handleSave} loading={loading} /> },
          { value: 'security', label: 'Security', children: <SecurityTab /> },
          { value: 'danger', label: 'Danger Zone', children: <DangerTab /> },
        ]}
      />
    </div>
  )
}

