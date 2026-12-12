import Link from 'next/link'
import { examples } from '@/lib/examples'
import { Icon } from './Icon'
import styles from './examples/ExampleGallery.module.css'

export function ExampleCard({ slug, name, category, featured = false }: {
  slug: string
  name: string
  category: string
  featured?: boolean
}) {
  const example = examples.find(item => item.slug === slug)
  if (!example) return null
  return (
    <Link href={example.href} className={styles.card} data-category={category} prefetch={false}>
      <div className={styles.art}>
        <img src={example.preview} alt="" width={1120} height={740}
          loading={featured ? 'eager' : 'lazy'} decoding="async" />
      </div>
      <div className={styles.caption}>
        <div className={styles.meta}>
          <span>{category}</span>
          <span><Icon name="layers" size={14} /> {example.components.length} components</span>
        </div>
        <h3>{name}<Icon name="arrow" size={18} /></h3>
        <p>{example.description}</p>
      </div>
    </Link>
  )
}
