export interface PropRow {
  name: string
  type: string
  default?: string
  required?: boolean
  description: string
}

interface PropsTableProps {
  rows: PropRow[]
}

export function PropsTable({ rows }: PropsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-vui-border">
      <table role="table" aria-label="Component props" className="props-table w-full text-sm">
        <thead role="rowgroup">
          <tr role="row" className="border-b border-vui-border bg-vui-surface-muted">
            <th scope="col" role="columnheader" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-vui-text-subtle">
              Prop
            </th>
            <th scope="col" role="columnheader" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-vui-text-subtle">
              Type
            </th>
            <th scope="col" role="columnheader" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-vui-text-subtle">
              Default
            </th>
            <th scope="col" role="columnheader" className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-vui-text-subtle">
              Description
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((row, i) => (
            <tr role="row"
              key={row.name}
              className={i % 2 === 0 ? 'bg-vui-surface' : 'bg-vui-surface-muted/50'}
            >
              <th scope="row" role="rowheader" className="px-4 py-3 text-left align-top">
                <span className="font-mono text-xs font-semibold text-vui-text">
                  {row.name}
                  {row.required && (
                    <span className="ml-1 text-vui-danger" title="Required">*</span>
                  )}
                </span>
              </th>
              <td role="cell" className="px-4 py-3 align-top">
                <span aria-hidden="true" className="props-field">Type</span>
                <code className="rounded bg-vui-surface-muted px-1.5 py-0.5 font-mono text-xs text-vui-primary">
                  {row.type}
                </code>
              </td>
              <td role="cell" className="px-4 py-3 align-top">
                <span aria-hidden="true" className="props-field">Default</span>
                {row.default ? (
                  <code className="rounded bg-vui-surface-muted px-1.5 py-0.5 font-mono text-xs text-vui-text-muted">
                    {row.default}
                  </code>
                ) : (
                  <span className="text-vui-text-subtle">—</span>
                )}
              </td>
              <td role="cell" className="px-4 py-3 align-top text-vui-text-muted leading-relaxed">
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
