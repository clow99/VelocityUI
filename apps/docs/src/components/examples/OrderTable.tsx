import { Badge, Card } from '@velocityuikit/velocityui'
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

export function OrderTable({ orders, labels }: { orders: Order[]; labels: StatusLabels }) {
  const showProduct = orders.some(order => order.product)
  return (
    <Card variant="bordered">
      <Card.Body>
        <table className={styles.orders} aria-label="Recent orders" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">Order</th>
              <th scope="col" role="columnheader">Customer</th>
              {showProduct && <th scope="col" role="columnheader">Product</th>}
              <th scope="col" role="columnheader">Status</th>
              <th scope="col" role="columnheader" className={styles.amount}>Amount</th>
              <th scope="col" role="columnheader" className={styles.date}>Date</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {orders.map(order => (
              <tr key={order.id} role="row">
                <th scope="row" role="rowheader" className={styles.id}>{order.id}</th>
                <td role="cell" className={styles.customer}>{order.customer}</td>
                {showProduct && <td role="cell" className={styles.product}>{order.product}</td>}
                <td role="cell" className={styles.status}>
                  <Badge variant={order.status} size="sm" dot>{labels[order.status]}</Badge>
                </td>
                <td role="cell" className={styles.amount}>{order.amount}</td>
                <td role="cell" className={styles.date}>{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card.Body>
    </Card>
  )
}
