import { Card, Tooltip } from '@velocityuikit/velocityui'
import styles from './Metrics.module.css'

type Metric = { label: string; value: string; change: string; up?: boolean; tooltip?: string }

export function Metrics({ items, comparison = 'last period' }: { items: Metric[]; comparison?: string }) {
  return (
    <div className={styles.grid}>
      {items.map(item => (
        <Card key={item.label} className={styles.metric}>
          <Card.Body>
            <p>{item.label}</p>
            <strong>{item.value}</strong>
            <div className={styles.trend}>
              <Tooltip content={item.tooltip ?? `Compared with ${comparison}`} placement="top">
                <span tabIndex={0} className={item.up === false ? 'trend-loss' : 'trend-gain'}>
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor"
                    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.change.startsWith('-') ? 'M1 4l4 4 3-3 7 7m-5 0h5V7' : 'M1 12l4-4 3 3 7-7m-5 0h5v5'} />
                  </svg>
                  {item.change}
                </span>
              </Tooltip>
              vs {comparison}
            </div>
          </Card.Body>
        </Card>
      ))}
    </div>
  )
}
