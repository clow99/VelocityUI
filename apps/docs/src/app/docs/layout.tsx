import { DocsSidebar } from '@/components/docs/DocsSidebar'
import { componentDescriptions } from '@/lib/componentDocs'
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs-layout">
      <DocsSidebar descriptions={componentDescriptions} />
      <main id="main-content" className="docs-main">
        {children}
      </main>
    </div>
  )
}
