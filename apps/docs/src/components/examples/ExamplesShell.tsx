import Link from 'next/link'
import { examples as allPages } from '@/lib/examples'
import { Icon } from '@/components/Icon'
import { ExampleSwitcher } from './ExampleSwitcher'

// The demos are client pages. Their server layouts can also supply static metadata.
export function exampleRoute(slug: string) {
  const index = allPages.findIndex(page => page.slug === slug)
  const current = allPages[index]
  if (!current) throw new Error(`Unknown example: ${slug}`)

  return {
    metadata: {
      title: `${current.name} · ${current.category} example — VelocityUI`,
      description: current.description,
    },
    Layout({ children }: { children: React.ReactNode }) {
      return <ExamplesShell index={index}>{children}</ExamplesShell>
    },
  }
}

function ExamplesShell({ index, children }: { index: number; children: React.ReactNode }) {
  const prev = allPages[index - 1]
  const next = allPages[index + 1]
  return (
    <div className="examples-shell">
      <div className="example-toolbar">
        <Link href="/examples">
          <Icon
            name="arrow"
            size={15}
            style={{ transform: 'rotate(180deg)' }}
          />
          All examples
        </Link>
        <ExampleSwitcher current={allPages[index]} />
        <span className="example-demo-label">
          <span className="status-dot" />
          Interactive demo
        </span>
      </div>
      <main id="main-content" className="example-main">
        <p className="example-data-notice">Fictional browser demo. No account, order or payment is created. Use made-up details and files. <Link href="/privacy">Privacy notice</Link></p>
        {children}
      </main>
      <nav className="example-pagination" aria-label="Example pagination">
        {prev ? (
          <Link href={'/examples/' + prev.slug}>
            <Icon
              name="arrow"
              size={16}
              style={{ transform: 'rotate(180deg)' }}
            />
            <span>
              <small>Previous example</small>
              {prev.name}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={'/examples/' + next.slug}>
            <span>
              <small>Next example</small>
              {next.name}
            </span>
            <Icon name="arrow" size={16} />
          </Link>
        )}
      </nav>
    </div>
  )
}
