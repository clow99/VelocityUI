'use client'

import { Alert, Badge, Button, Card, Dialog, Divider, Progress, Title } from '@velocityuikit/velocityui'
import { useState } from 'react'
import styles from './invoices.module.css'

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/mo',
    features: ['5 projects', '10 team members', '1 GB storage', 'Community support'],
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/mo',
    features: ['Unlimited projects', '50 team members', '50 GB storage', 'Priority support', 'Custom domain'],
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: '/mo',
    features: ['Everything in Pro', 'Unlimited members', '1 TB storage', 'SLA guarantee', 'Dedicated support'],
  },
]

const invoices = [
  { id: 'INV-2026-03', date: 'Mar 1, 2026', amount: '$29.00', status: 'success' },
  { id: 'INV-2026-02', date: 'Feb 1, 2026', amount: '$29.00', status: 'success' },
  { id: 'INV-2026-01', date: 'Jan 1, 2026', amount: '$29.00', status: 'success' },
  { id: 'INV-2025-12', date: 'Dec 1, 2025', amount: '$29.00', status: 'success' },
  { id: 'INV-2025-11', date: 'Nov 1, 2025', amount: '$29.00', status: 'success' },
] as const

const invoiceExport = 'data:text/csv;charset=utf-8,' + encodeURIComponent([
  'Invoice,Date,Amount,Status',
  ...invoices.map(({ id, date, amount }) => `${id},"${date}",${amount},Paid`),
].join('\r\n'))

function receiptUrl(invoice: (typeof invoices)[number]) {
  const details = ['VelocityUI example receipt', invoice.id, invoice.date, `Amount paid: ${invoice.amount}`, 'Status: Paid']
  return 'data:text/plain;charset=utf-8,' + encodeURIComponent(details.join('\n'))
}

const usage = [
  { label: 'Projects', used: 12, limit: 50, unit: '' },
  { label: 'Team members', used: 8, limit: 50, unit: '' },
  { label: 'Storage', used: 18.4, limit: 50, unit: ' GB' },
  { label: 'API calls', used: 41200, limit: 100000, unit: '' },
]

export default function BillingExamplePage() {
  const [current, setCurrent] = useState('Pro')
  const [method, setMethod] = useState('Visa ending in 4242')
  const [chooseMethod, setChooseMethod] = useState(false)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [upgradeOpen, setUpgradeOpen] = useState(false)
  const [cancelling, setCancelling] = useState(false)
  const [cancelled, setCancelled] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')
  const [upgrading, setUpgrading] = useState(false)

  const handleCancel = () => {
    setCancelling(true)
    setTimeout(() => {
      setCancelling(false)
      setCancelOpen(false)
      setCancelled(true)
    }, 1200)
  }

  const handleUpgrade = () => {
    setUpgrading(true)
    setTimeout(() => {
      setCurrent(selectedPlan)
      setCancelled(false)
      setUpgrading(false)
      setUpgradeOpen(false)
    }, 1200)
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Title as="h1" size="xl">Billing</Title>
        <p className="mt-2 text-vui-text-muted">
          Switch plans, check usage or download a sample invoice.
        </p>
      </div>

      {cancelled && (
        <Alert variant="warning">
          Your subscription has been cancelled. You&apos;ll retain access until the end of the billing period.
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            variant={plan.name === current ? 'shadow' : 'bordered'}
            size="md"
            className={plan.name === current ? 'ring-2 ring-vui-primary' : ''}
          >
            <Card.Header>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-vui-text">{plan.name}</p>
                  <p className="mt-0.5 text-2xl font-bold text-vui-text">
                    {plan.price}
                    <span className="text-sm font-normal text-vui-text-muted">{plan.period}</span>
                  </p>
                </div>
                {plan.name === current && (
                  <Badge variant="primary" size="sm">Current plan</Badge>
                )}
              </div>
            </Card.Header>
            <Card.Body>
              <ul className="flex flex-col gap-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-vui-text-muted">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-green-500">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </Card.Body>
            <Card.Footer>
              {plan.name === current ? (
                <Button
                  variant="outline"
                  fullWidth
                  size="sm"
                  onClick={() => setCancelOpen(true)}
                  disabled={cancelled}
                >
                  {cancelled ? 'Cancelled' : 'Cancel plan'}
                </Button>
              ) : (
                <Button
                  fullWidth
                  size="sm"
                  onClick={() => { setSelectedPlan(plan.name); setUpgradeOpen(true) }}
                >
                  Switch to {plan.name}
                </Button>
              )}
            </Card.Footer>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card variant="bordered">
          <Card.Header>
            <div className="flex items-center justify-between">
              <p className="font-semibold text-vui-text">Usage this period</p>
              <Badge variant="default" size="sm">Resets Apr 1</Badge>
            </div>
          </Card.Header>
          <Card.Body>
            <div className="flex flex-col gap-5">
              {usage.map((item) => {
                const pct = Math.round((item.used / item.limit) * 100)
                const variant = pct >= 80 ? 'danger' : pct >= 60 ? 'warning' : 'primary'
                return (
                  <div key={item.label} className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-vui-text">{item.label}</span>
                      <span className="text-vui-text-muted">
                        {item.used.toLocaleString()}{item.unit} / {item.limit.toLocaleString()}{item.unit}
                      </span>
                    </div>
                    <Progress aria-label={item.label} value={pct} size="sm" variant={variant} />
                  </div>
                )
              })}
            </div>
          </Card.Body>
        </Card>

        <Card variant="bordered">
          <Card.Header>
            <div className="flex items-center justify-between">
              <p className="font-semibold text-vui-text">Payment method</p>
              <Button size="sm" variant="outline" onClick={() => setChooseMethod(true)}>Update</Button>
            </div>
          </Card.Header>
          <Card.Body>
            <div className="flex flex-wrap items-center gap-3 rounded-lg border border-vui-border bg-vui-surface-muted p-4">
              <div className="flex h-10 w-16 items-center justify-center rounded-md border border-vui-border bg-vui-surface text-xs font-bold text-vui-text">
                {method.startsWith('Visa') ? 'VISA' : 'MC'}
              </div>
              <div>
                <p className="text-sm font-medium text-vui-text">{method}</p>
                <p className="text-xs text-vui-text-muted">Expires 08 / 2028</p>
              </div>
              <Badge variant="success" size="sm" className="ml-auto">Default</Badge>
            </div>
            <Divider className="my-4" />
            <p className="text-xs text-vui-text-muted">Choose between two fictional cards. Payment information stays read-only.</p>
          </Card.Body>
        </Card>
      </div>

      <Card variant="bordered">
        <Card.Header>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="invoice-history" className="font-semibold text-vui-text">Invoice history</h2>
            <a className={styles.export} download="velocityui-invoices.csv" href={invoiceExport}>
              Export CSV
            </a>
          </div>
        </Card.Header>
        <Card.Body>
          <table className={styles.invoices} aria-labelledby="invoice-history" role="table">
            <thead role="rowgroup">
              <tr role="row">
                {['Invoice', 'Date', 'Amount', 'Status', 'Receipt'].map((label) => (
                  <th key={label} role="columnheader" scope="col">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {invoices.map((invoice) => (
                <tr key={invoice.id} role="row">
                  <th className={styles.identifier} scope="row" role="rowheader">{invoice.id}</th>
                  <td className={styles.date} role="cell">{invoice.date}</td>
                  <td className={styles.amount} role="cell">{invoice.amount}</td>
                  <td className={styles.status} role="cell">
                    <Badge variant={invoice.status} size="sm" dot>Paid</Badge>
                  </td>
                  <td className={styles.receipt} role="cell">
                    <a href={receiptUrl(invoice)} download={`${invoice.id}.txt`} aria-label={`Download receipt for ${invoice.id}`}>Receipt <span aria-hidden="true">↓</span></a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card.Body>
      </Card>

      <Dialog open={chooseMethod} onClose={() => setChooseMethod(false)} title="Payment method" size="sm">
        <Dialog.Body>
          <div className="flex flex-col gap-3">
            {['Visa ending in 4242', 'Mastercard ending in 1234'].map(card => (
              <Button key={card} variant={method === card ? 'primary' : 'outline'} aria-pressed={method === card}
                onClick={() => { setMethod(card); setChooseMethod(false) }}>{card}</Button>
            ))}
          </div>
        </Dialog.Body>
      </Dialog>
      <Dialog
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        title="Cancel subscription"
        description={`Cancel your ${current} demo plan at the end of this billing period?`}
        size="sm"
      >
        <Dialog.Footer>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setCancelOpen(false)}>Keep plan</Button>
            <Button variant="danger" loading={cancelling} onClick={handleCancel}>
              {cancelling ? 'Cancelling...' : 'Yes, cancel'}
            </Button>
          </div>
        </Dialog.Footer>
      </Dialog>

      <Dialog
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        title={`Switch to ${selectedPlan}`}
        description={`Switch to ${selectedPlan} in this demo? No charge is made.`}
        size="sm"
      >
        <Dialog.Footer>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setUpgradeOpen(false)}>Cancel</Button>
            <Button loading={upgrading} onClick={handleUpgrade}>
              {upgrading ? 'Switching...' : 'Confirm switch'}
            </Button>
          </div>
        </Dialog.Footer>
      </Dialog>
    </div>
  )
}

