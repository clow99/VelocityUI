import { Icon } from './Icon'

export function CatalogView({ list, onChange }: { list: boolean; onChange: (list: boolean) => void }) {
  return (
    <div className="catalog-view" role="group" aria-label="Catalog view">
      {(['grid', 'list'] as const).map(view => {
        const label = view === 'grid' ? 'Grid view' : 'List view'
        return (
          <button
            type="button" key={view} aria-label={label} title={label}
            aria-pressed={list === (view === 'list')}
            onClick={() => onChange(view === 'list')}
          >
            <Icon name={view} size={17} />
          </button>
        )
      })}
    </div>
  )
}
