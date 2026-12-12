import { ComponentCatalog } from '@/components/ComponentCatalog'
import { componentDescriptions } from '@/lib/componentDocs'
import { THEMES } from '@/lib/themes'
import { docsComponents } from '@/lib/navigation'
export const metadata = {
  title: 'Components — VelocityUI',
  description:
    'Explore the full VelocityUI component library. Find live previews, typed APIs, and ready-to-use examples.',
}
export default function ComponentsPage() {
  return (
    <article className="catalog-page">
      <div className="page-heading">
        <h1>Components</h1>
        <p>Explore {docsComponents.length} React components in {THEMES.length} themes. Pick one to try it and copy the code.</p>
      </div>
      <ComponentCatalog descriptions={componentDescriptions} />
    </article>
  )
}
