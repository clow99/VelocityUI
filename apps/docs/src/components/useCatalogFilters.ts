'use client'

import { useEffect, useState } from 'react'

const defaults = { query: '', category: 'All', list: false, component: '', playground: false }

// Render the complete catalog in static HTML, then restore shared links and history.
export function useCatalogFilters(categories: string[], components?: string[]) {
  const [filters, setFilters] = useState(defaults)
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(window.location.search)
      const category = params.get('category') ?? ''
      const component = params.get('component') ?? ''
      setFilters({
        category: categories.includes(category) ? category : 'All',
        query: params.get('q') ?? '',
        list: params.get('view') === 'list',
        component: components?.includes(component) ? component : '',
        playground: params.get('playground') === '1',
      })
    }
    restore()
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [categories, components])

  function update(change: Partial<typeof defaults>) {
    const next = { ...filters, ...change }
    setFilters(next)
    const url = new URL(window.location.href)
    const values = {
      q: next.query, category: next.category === 'All' ? '' : next.category,
      view: next.list ? 'list' : '', component: next.component, playground: next.playground ? '1' : '',
    }
    for (const [key, value] of Object.entries(values)) {
      if (value) url.searchParams.set(key, value)
      else url.searchParams.delete(key)
    }
    window.history.replaceState(null, '', url)
  }

  return { ...filters, update, clear: () => update({ ...defaults, list: filters.list }) }
}
