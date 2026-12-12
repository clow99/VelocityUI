import { ExampleCatalog } from '@/components/ExampleCatalog'
import { examples } from '@/lib/examples'
import styles from '@/components/examples/ExampleGallery.module.css'

export const metadata = {
  title: 'Examples — VelocityUI',
  description: 'Explore complete React layouts for dashboards, authentication, forms, and chat.',
}

export default function ExamplesPage() {
  return (
    <main id="main-content" className={`page-container ${styles.page}`}>
      <header className={styles.heading}>
        <h1>Examples</h1>
        <p>Try {examples.length} interactive React pages and explore the components behind each one.</p>
      </header>
      <ExampleCatalog />
    </main>
  )
}
