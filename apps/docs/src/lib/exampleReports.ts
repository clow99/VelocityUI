// Only the small, fictional datasets bundled with the examples are exported.
export function downloadReport(
  filename: string,
  rows: Record<string, string | number>[],
  format: 'csv' | 'json' = 'csv',
) {
  if (!rows.length) return
  const columns = Object.keys(rows[0])
  const csvRow = (cells: (string | number)[]) =>
    cells.map(cell => `"${String(cell).replaceAll('"', '""')}"`).join(',')
  const content = format === 'json'
    ? JSON.stringify(rows, null, 2)
    : [csvRow(columns), ...rows.map(row => csvRow(columns.map(key => row[key])))].join('\r\n')
  const link = document.createElement('a')
  const mime = format === 'json' ? 'application/json' : 'text/csv'
  link.href = `data:${mime};charset=utf-8,${encodeURIComponent(content)}`
  link.download = `velocityui-${filename}.${format}`
  link.click()
}
