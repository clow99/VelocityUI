import Link from 'next/link'
import { examples as allPages } from '@/lib/examples'
import { docsComponents } from '@/lib/navigation'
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
  const current = allPages[index]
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
        <ExampleSwitcher current={current} />
        <span className="example-demo-label">
          <span className="status-dot" />
          Interactive demo
        </span>
      </div>
      <main id="main-content" className="example-main">
        <div className="example-info">
          <p className="example-data-notice">Fictional demo. Use made-up details and files. No accounts, orders or payments are created. <Link href="/privacy">Privacy notice</Link></p>
          <details>
            <summary><Icon name="layers" size={16} />{current.components.length} components<Icon name="chevron" size={14} /></summary>
            <nav aria-label="Components used in this example">
              {docsComponents.filter(item => current.components.includes(item.name)).map(item => (
                <Link key={item.slug} href={'/docs/' + item.slug} prefetch={false}>
                  {item.name} <Icon name="arrow" size={13} />
                </Link>
              ))}
            </nav>
          </details>
        </div>
        <div data-example-page={current.slug}>{children}</div>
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
