'use client'

import { Badge, Button, Card, Dialog, Select, Tabs, Title } from '@velocityuikit/velocityui'
import { OrderTable, orderReport, useOrders, type Order } from '@/components/examples/OrderTable'
import { Metrics } from '@/components/examples/Metrics'
import { Icon } from '@/components/Icon'
import { downloadReport } from '@/lib/exampleReports'
import { useState } from 'react'

const stats = [
  { label: 'Total Revenue', value: '$48,295', change: '+12.5%', up: true },
  { label: 'Active Users', value: '3,842', change: '+8.1%', up: true },
  { label: 'New Orders', value: '284', change: '-3.2%', up: false },
  { label: 'Conversion Rate', value: '4.6%', change: '+0.4%', up: true },
]

const recentOrders: Order[] = [
  { id: '#ORD-001', customer: 'Alice Johnson', status: 'success', amount: '$120.00', date: 'Mar 4, 2026' },
  { id: '#ORD-002', customer: 'Bob Smith', status: 'warning', amount: '$89.50', date: 'Mar 4, 2026' },
  { id: '#ORD-003', customer: 'Carol White', status: 'success', amount: '$345.00', date: 'Mar 3, 2026' },
  { id: '#ORD-004', customer: 'David Brown', status: 'danger', amount: '$210.75', date: 'Mar 3, 2026' },
  { id: '#ORD-005', customer: 'Eva Martinez', status: 'success', amount: '$67.20', date: 'Mar 2, 2026' },
]

const statusLabel = {
  success: 'Completed',
  warning: 'Pending',
  danger: 'Cancelled',
}

const activityContent = (
  <Card variant="bordered">
    <Card.Body>
      <div className="flex flex-col gap-4">
        {[
          { action: 'New user registered', time: '2 minutes ago', color: 'bg-blue-500' },
          { action: 'Order #ORD-003 completed', time: '15 minutes ago', color: 'bg-green-500' },
          { action: 'Server restarted', time: '1 hour ago', color: 'bg-yellow-500' },
          { action: 'Order #ORD-004 cancelled', time: '3 hours ago', color: 'bg-red-500' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className={`h-2 w-2 flex-shrink-0 rounded-full ${item.color}`} />
            <span className="flex-1 text-sm text-vui-text">{item.action}</span>
            <span className="text-xs text-vui-text-muted">{item.time}</span>
          </div>
        ))}
      </div>
    </Card.Body>
  </Card>
)

const teamContent = (
  <Card variant="bordered">
    <Card.Body>
      <div className="flex flex-col gap-3">
        {[
          { name: 'Alice Johnson', role: 'Admin', initials: 'AJ', status: 'success' },
          { name: 'Bob Smith', role: 'Editor', initials: 'BS', status: 'success' },
          { name: 'Carol White', role: 'Viewer', initials: 'CW', status: 'warning' },
        ].map((member) => (
          <div key={member.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-vui-primary text-xs font-bold text-white">
                {member.initials}
              </div>
              <div>
                <p className="text-sm font-medium text-vui-text">{member.name}</p>
                <p className="text-xs text-vui-text-muted">{member.role}</p>
              </div>
            </div>
            <Badge variant={member.status as 'success' | 'warning'} size="sm">
              {member.status === 'success' ? 'Active' : 'Away'}
            </Badge>
          </div>
        ))}
      </div>
    </Card.Body>
  </Card>
)

export default function DashboardExamplePage() {
  const view = useOrders(recentOrders, statusLabel)
  const [exportOpen, setExportOpen] = useState(false)
  const [exportFormat, setExportFormat] = useState('csv')

  const handleExport = () => {
    downloadReport('orders', orderReport(view.rows, statusLabel), exportFormat === 'json' ? 'json' : 'csv')
    setExportOpen(false)
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
        <div>
          <Title as="h1" size="xl">
            Dashboard
          </Title>
          <p className="mt-2 text-vui-text-muted">
            Review orders, activity and team access for March 2026.
          </p>
        </div>
        <Button className="shrink-0" disabled={!view.rows.length} leftIcon={<Icon name="download" size={16} />} onClick={() => setExportOpen(true)}>Export Report</Button>
      </div>

      <Metrics items={stats} comparison="last month" />

      <Tabs
        defaultValue="orders"
        items={[
          { value: 'orders', label: 'Recent Orders', children: <OrderTable view={view} /> },
          { value: 'activity', label: 'Activity', children: activityContent },
          { value: 'team', label: 'Team', children: teamContent },
        ]}
      />

      <Dialog
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        title="Export Report"
        description={`Download ${view.rows.length} matching order${view.rows.length === 1 ? '' : 's'} with customer names, amounts and dates.`}
        size="sm"
      >
        <Dialog.Body>
          <Select
            label="Export format"
            fullWidth
            value={exportFormat}
            onChange={(e) => setExportFormat(e.target.value)}
          >
            <option value="csv">CSV (.csv)</option>
            <option value="json">JSON (.json)</option>
          </Select>
        </Dialog.Body>
        <Dialog.Footer>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setExportOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleExport}>Export</Button>
          </div>
        </Dialog.Footer>
      </Dialog>
    </div>
  )
}

