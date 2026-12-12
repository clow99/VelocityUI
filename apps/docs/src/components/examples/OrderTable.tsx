import { useState } from 'react'
import { Avatar, Badge, Button, Input, Select, Table, type TableColumn } from '@velocityuikit/velocityui'
import styles from './OrderTable.module.css'

export type Order = {
  id: string
  customer: string
  product?: string
  status: 'success' | 'warning' | 'danger'
  amount: string
  date: string
}

type StatusLabels = Record<Order['status'], string>

export function orderReport(orders: Order[], labels: StatusLabels) {
  return orders.map(order => ({
    Order: order.id,
    Customer: order.customer,
    ...(order.product ? { Product: order.product } : {}),
    Status: labels[order.status],
    Amount: order.amount,
    Date: order.date,
  }))
}

export function useOrders(orders: Order[], labels: StatusLabels) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [sort, setSort] = useState('recent')
  const showProduct = orders.some(order => order.product)
  const terms = query.toLowerCase().trim().split(/\s+/)
  const rows = orders.filter(order => {
    if (status && order.status !== status) return false
    const text = [order.id, order.customer, order.product, order.amount].join(' ').toLowerCase()
    return terms.every(term => text.includes(term))
  })

  // Both sample reports arrive in reverse chronological order.
  if (sort === 'oldest') rows.reverse()
  if (sort === 'customer') rows.sort((a, b) => a.customer.localeCompare(b.customer, 'en'))
  if (sort === 'high' || sort === 'low') {
    const amount = (order: Order) => Number(order.amount.replace(/[$,]/g, ''))
    rows.sort((a, b) => (amount(a) - amount(b)) * (sort === 'high' ? -1 : 1))
  }

  function clear() {
    setQuery('')
    setStatus('')
    setSort('recent')
  }

  return { rows, total: orders.length, labels, showProduct, query, setQuery, status, setStatus, sort, setSort, clear }
}

export function OrderTable({ view }: { view: ReturnType<typeof useOrders> }) {
  const { showProduct, labels, rows } = view
  const columns: TableColumn<Order>[] = [
    { key: 'id', header: 'Order', rowHeader: true },
    {
      key: 'customer', header: 'Customer',
      render: (_, order) => (
        <span className={styles.person}>
          <span aria-hidden="true"><Avatar name={order.customer} size="xs" /></span>
          {order.customer}
        </span>
      ),
    },
    ...(showProduct ? [{ key: 'product', header: 'Product' }] : []),
    {
      key: 'status', header: 'Status',
      render: (_, order) => <Badge variant={order.status} size="sm" dot>{labels[order.status]}</Badge>,
    },
    { key: 'amount', header: 'Amount' },
    { key: 'date', header: 'Date' },
  ]

  return (
    <div className={styles.panel}>
      <div className={styles.filters}>
        <Input type="search" size="sm" fullWidth search aria-label="Search orders"
          placeholder={showProduct ? 'Order, customer or product' : 'Order or customer'}
          value={view.query} onChange={event => view.setQuery(event.target.value)} />
        <Select aria-label="Order status" size="sm" fullWidth value={view.status}
          onChange={event => view.setStatus(event.target.value)}
          options={[
            { value: '', label: 'All statuses' },
            ...Object.entries(labels).map(([value, label]) => ({ value, label })),
          ]} />
        <Select aria-label="Sort orders" size="sm" fullWidth value={view.sort}
          onChange={event => view.setSort(event.target.value)}
          options={[
            { value: 'recent', label: 'Newest first' }, { value: 'oldest', label: 'Oldest first' },
            { value: 'high', label: 'Highest amount' }, { value: 'low', label: 'Lowest amount' },
            { value: 'customer', label: 'Customer A–Z' },
          ]} />
      </div>
      <Table
        aria-label="Recent orders" className={styles.orders} columns={columns} data={rows}
        getRowKey={order => order.id} emptyMessage="No orders match your filters."
      />
      <div className={styles.summary}>
        <span role="status">{rows.length} of {view.total} orders</span>
        {(view.query || view.status || view.sort !== 'recent') && (
          <Button variant="ghost" size="sm" onClick={view.clear}>Reset filters</Button>
        )}
      </div>
    </div>
  )
}
