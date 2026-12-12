'use client'

import {
  Alert,
  Badge,
  Button,
  Card,
  Progress,
  Select,
  Tabs,
  Title,
  Tooltip,
} from '@velocityuikit/velocityui'
import { OrderTable, orderReport, type Order } from '@/components/examples/OrderTable'
import { downloadReport } from '@/lib/exampleReports'
import { useState } from 'react'

// Sample orders as of March 31, grouped by when they appeared in the sales report.
const thisWeek: Order[] = [
  {
    id: '#5091',
    customer: 'Emma Wilson',
    product: 'Wireless Headphones',
    status: 'success',
    amount: '$89.99',
    date: 'Mar 31',
  },
  {
    id: '#5090',
    customer: 'James Lee',
    product: 'USB-C Hub',
    status: 'warning',
    amount: '$49.00',
    date: 'Mar 30',
  },
]
const thisMonth: Order[] = [
  ...thisWeek,
  {
    id: '#5089',
    customer: 'Sophia Chen',
    product: 'Mechanical Keyboard',
    status: 'success',
    amount: '$129.99',
    date: 'Mar 3',
  },
  {
    id: '#5088',
    customer: 'Liam Patel',
    product: 'Webcam Pro',
    status: 'danger',
    amount: '$79.50',
    date: 'Mar 3',
  },
  {
    id: '#5087',
    customer: 'Olivia Kim',
    product: 'Desk Mat XL',
    status: 'success',
    amount: '$34.99',
    date: 'Mar 2',
  },
]
const thisQuarter: Order[] = [
  ...thisMonth,
  { id: '#5086', customer: 'Mia Liu', product: 'USB-C Hub', status: 'success', amount: '$49.00', date: 'Feb 27' },
]

const statusLabel = {
  success: 'Fulfilled',
  warning: 'Processing',
  danger: 'Refunded',
}

const products = [
  { name: 'Wireless Headphones', sold: 312, stock: 84, price: 89.99, pct: 78 },
  { name: 'Mechanical Keyboard', sold: 198, stock: 12, price: 129.99, pct: 59 },
  { name: 'USB-C Hub', sold: 441, stock: 203, price: 49, pct: 43 },
  { name: 'Webcam Pro', sold: 167, stock: 55, price: 79.5, pct: 31 },
  { name: 'Desk Mat XL', sold: 524, stock: 310, price: 34.99, pct: 24 },
]

function storeReport(period: string) {
  const orders = period === 'week' ? thisWeek : period === 'quarter' ? thisQuarter : thisMonth
  const factor = period === 'week' ? 0.25 : period === 'quarter' ? 3 : 1
  const dollars = (value: number) => '$' + Math.round(value).toLocaleString('en-US')
  const topProducts = products.map(product => {
    const sold = Math.round(product.sold * factor)
    return { ...product, sold, revenue: dollars(sold * product.price) }
  })
  const revenue = topProducts.reduce((sum, product) => sum + product.sold * product.price, 0)
  const count = 1248 * factor
  const stats = [
    { label: 'Revenue', value: dollars(revenue), change: '+14.2%', up: true },
    { label: 'Orders', value: count.toLocaleString('en-US'), change: '+9.8%', up: true },
    { label: 'Avg. Order Value', value: '$' + (revenue / count).toFixed(2), change: '-2.3%', up: false },
    { label: 'Return Rate', value: '3.2%', change: '-0.8%', up: true },
  ]
  return { orders, topProducts, stats }
}

const renderProducts = (topProducts: ReturnType<typeof storeReport>['topProducts']) => (
  <div className="flex flex-col gap-4">
    {topProducts.find((p) => p.stock < 20) && (
      <Alert variant="warning">
        Some products are running low on stock. Review inventory soon.
      </Alert>
    )}
    <Card variant="bordered">
      <Card.Body>
        <div className="flex flex-col gap-5">
          {topProducts.map((product) => (
            <div key={product.name} className="flex flex-col gap-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-vui-text">{product.name}</span>
                  {product.stock < 20 && (
                    <Badge variant="warning" size="sm">
                      Low stock
                    </Badge>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-x-4 text-vui-text-muted">
                  <Tooltip content={`${product.sold} units sold`} placement="left">
                    <span className="cursor-default font-medium text-vui-text">
                      {product.revenue}
                    </span>
                  </Tooltip>
                  <span>{product.stock} in stock</span>
                </div>
              </div>
              <Progress
                value={product.pct}
                size="sm"
                variant={product.pct >= 60 ? 'success' : product.pct >= 30 ? 'primary' : 'warning'}
              />
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  </div>
)

export default function EcommerceExamplePage() {
  const [period, setPeriod] = useState('month')
  const [tab, setTab] = useState('orders')
  const { orders, topProducts, stats } = storeReport(period)

  function exportTab() {
    const rows = tab === 'orders' ? orderReport(orders, statusLabel) : topProducts.map(product => ({
      Product: product.name, Sold: product.sold, Stock: product.stock, Revenue: product.revenue,
    }))
    downloadReport(`store-${tab}-${period}`, rows)
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Title as="h1" size="xl">
            E-Commerce
          </Title>
          <p className="mt-2 text-vui-text-muted">
            A store dashboard built with Card, Badge, Progress, Alert, Tabs, Tooltip, and Select.
          </p>
        </div>
        <div className="report-actions">
          <Select fullWidth aria-label="Sales period" value={period} onChange={(e) => setPeriod(e.target.value)} size="sm">
            <option value="week">This week</option>
            <option value="month">This month</option>
            <option value="quarter">This quarter</option>
          </Select>
          <Button size="sm" variant="outline" onClick={exportTab}>
            Export CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} variant="shadow" size="sm">
            <Card.Body>
              <p className="text-xs font-medium text-vui-text-muted">{stat.label}</p>
              <p className="mt-1 text-xl font-bold text-vui-text sm:text-2xl">{stat.value}</p>
              <p
                className={`mt-1 text-xs font-medium ${stat.up ? 'trend-gain' : 'trend-loss'}`}
              >
                {stat.change} vs last period
              </p>
            </Card.Body>
          </Card>
        ))}
      </div>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: 'orders', label: 'Recent Orders', children: <OrderTable orders={orders} labels={statusLabel} /> },
          { value: 'products', label: 'Top Products', children: renderProducts(topProducts) },
        ]}
      />
    </div>
  )
}
