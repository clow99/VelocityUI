'use client'

import { examples, matchesExample } from '@/lib/examples'
import { pageExamples } from '@/lib/navigation'
import { CatalogView } from './CatalogView'
import { useCatalogFilters } from './useCatalogFilters'
import { ExampleCard } from './ExampleCard'
import { Icon } from './Icon'
import styles from './examples/ExampleGallery.module.css'

const categories = ['All', ...pageExamples.map(group => group.label)]
const components = [...new Set(examples.flatMap(example => example.components))].sort()
// Lead with examples of different layouts. Keep each demo in the gallery just once.
const featured = ['dashboard', 'direct-messages', 'checkout', 'login', 'analytics', 'team', 'animated-backgrounds']
const rank = (slug: string) => featured.includes(slug) ? featured.indexOf(slug) : featured.length
const gallery = [...examples].sort((a, b) => rank(a.slug) - rank(b.slug))

export function ExampleCatalog() {
  const { query, category, component, list, update, clear } = useCatalogFilters(categories, components)
  const matches = gallery.filter(page =>
    (!component || page.components.includes(component)) && matchesExample(page, query),
  )
  const pages = matches.filter(page => category === 'All' || category === page.category)
  return (
    <section id="example-library" aria-label="Example library" className={styles.library}>
      <div className={styles.toolbar}>
        <label className="search-field">
          <Icon name="search" size={18} />
          <input type="search" aria-label="Search examples" placeholder="Find a page, feature or component"
            value={query} onChange={event => update({ query: event.target.value })} />
        </label>
        <label className={styles.componentFilter}>
          <Icon name="layers" size={16} />
          <select aria-label="Filter by component" value={component}
            onChange={event => update({ component: event.target.value })}>
            <option value="">All components</option>
            {components.map(name => <option key={name}>{name}</option>)}
          </select>
          <Icon name="chevron" size={14} />
        </label>
        <CatalogView list={list} onChange={list => update({ list })} />
      </div>
      <div className="filter-options" role="group" aria-label="Example category">
        {categories.map(label => (
          <button type="button" key={label} aria-pressed={category === label} onClick={() => update({ category: label })}>
            {label}
            <span className={styles.count} aria-hidden="true">
              {label === 'All' ? matches.length : matches.filter(page => page.category === label).length}
            </span>
          </button>
        ))}
      </div>
      <div className="catalog-results">
        <p role="status">
          {pages.length} {pages.length === 1 ? 'example' : 'examples'}
          {component && ` using ${component}`}
        </p>
        {(query || component || category !== 'All') && (
          <button type="button" onClick={clear}>Clear filters <Icon name="close" size={14} /></button>
        )}
      </div>
      <div className={list ? styles.list : styles.grid}>
        {pages.map((page, index) => (
          <ExampleCard key={page.slug} {...page} featured={index < 3} />
        ))}
      </div>
      {!pages.length && (
        <div className="catalog-empty">
          <Icon name="search" size={28} />
          <h2>No examples found</h2>
          <p>Try another component or search for “charts” or “validation”.</p>
          <button type="button" className="button-link secondary" onClick={clear}>Show all examples</button>
        </div>
      )}
    </section>
  )
}
