'use client'

import { useState } from 'react'
import { Table } from '@velocityuikit/velocityui'
import { members, type playgroundProps } from '@/lib/playgrounds'

export function TablePreview(props: ReturnType<typeof playgroundProps>['table']) {
  const [key, setKey] = useState<keyof typeof members[number] | ''>('')
  const [dir, setDir] = useState<'asc' | 'desc'>('asc')
  const rows = [...members].sort((a, b) =>
    key ? a[key].localeCompare(b[key]) * (dir === 'asc' ? 1 : -1) : 0,
  )

  return (
    <Table
      {...props}
      columns={[
        { key: 'name', header: 'Name', sortable: true },
        { key: 'role', header: 'Role', sortable: true },
        { key: 'status', header: 'Status' },
        { key: 'joined', header: 'Joined', sortable: true },
      ]}
      data={rows}
      sortKey={key}
      sortDir={dir}
      onSort={(column, direction) => {
        if (column !== 'name' && column !== 'role' && column !== 'joined') return
        setKey(column)
        setDir(direction)
      }}
    />
  )
}

