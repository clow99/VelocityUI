'use client'

import Link from 'next/link'
import { isPlayground, playgrounds } from '@/lib/playgrounds'
import { CatalogView } from './CatalogView'
import { useCatalogFilters } from './useCatalogFilters'
import { componentCategories, docsComponents } from '@/lib/navigation'
import { searchEntries } from '@/lib/search'
import { Icon } from './Icon'
import { catalogSamples } from './docs/CatalogSamples'

const categories = ['All', ...componentCategories.map(category => category.label)]

export function ComponentCatalog({ descriptions }: { descriptions: Record<string, string> }) {
  const { query, category, list, playground, update, clear } = useCatalogFilters(categories)
  const results = searchEntries(docsComponents, query, descriptions)
    .filter(item => (category === 'All' || category === item.group) && (!playground || isPlayground(item.slug)))

  return (
    <>
      <div className="catalog-controls">
        <label className="search-field">
          <Icon name="search" />
          <input
            type="search"
            aria-label="Search components"
            placeholder="Find a component"
            value={query}
            onChange={event => update({ query: event.target.value })}
          />
        </label>
        <CatalogView list={list} onChange={list => update({ list })} />
        <div className="filter-options" role="group" aria-label="Component category">
          {categories.map(label => (
            <button
              key={label}
              type="button"
              aria-pressed={category === label}
              onClick={() => update({ category: label })}
            >
              {label}
            </button>
          ))}
          <button type="button" className="playground-filter" aria-pressed={playground}
            onClick={() => update({ playground: !playground })}>
            <Icon name="tune" size={15} /> Playgrounds ({playgrounds.length})
          </button>
        </div>
      </div>
      <div className="catalog-results">
        <p role="status">
          {results.length} component{results.length === 1 ? '' : 's'}
          {category !== 'All' ? ' in ' + category.toLowerCase() : ''}
        </p>
        {(query || category !== 'All' || playground) && (
          <button type="button" onClick={clear}>
            Clear filters <Icon name="close" size={14} />
          </button>
        )}
      </div>
      <div className={list ? 'catalog-list' : 'catalog-grid'}>
        {results.map(({ slug, name, group }) => {
          const sample = catalogSamples[slug]
          return (
            <Link href={'/docs/' + slug} className="catalog-card" key={slug} prefetch={false}>
              {!list && <div className="catalog-sample" aria-hidden="true">{sample?.preview}</div>}
              <h2 className={name.length > 15 ? 'catalog-long-name' : undefined}>
                {name}
                {isPlayground(slug) && (
                  <span className="playground-mark" title="Interactive playground">
                    <Icon name="tune" size={14} /><span className="sr-only"> with playground</span>
                  </span>
                )}
              </h2>
              <p>{sample?.caption ?? descriptions[slug]}</p>
              <span className="catalog-category">{group}</span>
              <Icon name="arrow" size={16} />
            </Link>
          )
        })}
      </div>
      {!results.length && (
        <div className="catalog-empty">
          <Icon name="search" size={28} />
          <h2>No components found</h2>
          <p>Try another name or clear the filters to see every component.</p>
        </div>
      )}
    </>
  )
}
