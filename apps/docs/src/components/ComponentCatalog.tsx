'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { componentCategories, docsComponents } from '@/lib/navigation'
import { searchEntries } from '@/lib/search'
import { Icon } from './Icon'
import { catalogSamples } from './docs/CatalogSamples'

const categories = ['All', ...componentCategories.map(category => category.label)]
const defaults = { query: '', category: 'All', list: false }

export function ComponentCatalog({ descriptions }: { descriptions: Record<string, string> }) {
  const [filters, setFilters] = useState(defaults)
  const { query, category, list } = filters
  const results = searchEntries(docsComponents, query, descriptions)
    .filter(item => category === 'All' || category === item.group)

  // Keep the full library in the static HTML. Restore filters for shared links and Back.
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(window.location.search)
      const value = params.get('category') ?? ''
      setFilters({
        category: categories.includes(value) ? value : 'All',
        query: params.get('q') ?? '',
        list: params.get('view') === 'list',
      })
    }
    restore()
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])

  function update(change: Partial<typeof defaults>) {
    const next = { ...filters, ...change }
    setFilters(next)
    const url = new URL(window.location.href)
    const values = { q: next.query, category: next.category === 'All' ? '' : next.category, view: next.list ? 'list' : '' }
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value)
      else url.searchParams.delete(key)
    }
    window.history.replaceState(null, '', url)
  }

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
        <div className="catalog-view" role="group" aria-label="Catalog view">
          {(['grid', 'list'] as const).map(view => (
            <button
              type="button"
              key={view}
              aria-label={view === 'grid' ? 'Grid view' : 'List view'}
              title={view === 'grid' ? 'Grid view' : 'List view'}
              aria-pressed={view === (list ? 'list' : 'grid')}
              onClick={() => update({ list: view === 'list' })}
            >
              <Icon name={view} size={17} />
            </button>
          ))}
        </div>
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
        </div>
      </div>
      <div className="catalog-results">
        <p role="status">
          {results.length} component{results.length === 1 ? '' : 's'}
          {category !== 'All' ? ' in ' + category.toLowerCase() : ''}
        </p>
        {(query || category !== 'All') && (
          <button type="button" onClick={() => update({ query: '', category: 'All' })}>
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
              <h2 className={name.length > 15 ? 'catalog-long-name' : undefined}>{name}</h2>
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
