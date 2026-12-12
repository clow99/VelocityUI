'use client'

import {
  Badge,
  Button,
  Card,
  Progress,
  Select,
  Tabs,
  Title,
  Tooltip,
} from '@velocityuikit/velocityui'
import { downloadReport } from '@/lib/exampleReports'
import { useState } from 'react'

const topPages = [
  { path: '/home', views: 48210, change: '+12%', up: true },
  { path: '/pricing', views: 22140, change: '+31%', up: true },
  { path: '/docs/button', views: 18930, change: '+8%', up: true },
  { path: '/blog/release-v1', views: 14520, change: '+54%', up: true },
  { path: '/examples/dashboard', views: 9840, change: '-3%', up: false },
  { path: '/login', views: 7760, change: '+2%', up: true },
]

const trafficSources = [
  { source: 'Organic Search', visits: 54200 },
  { source: 'Direct', visits: 31800 },
  { source: 'Referral', visits: 22600 },
  { source: 'Social', visits: 11400 },
  { source: 'Email', visits: 4530 },
]

const weeklyData = [
  { day: 'Mon', visitors: 14200, views: 38100 },
  { day: 'Tue', visitors: 16800, views: 44900 },
  { day: 'Wed', visitors: 19100, views: 51300 },
  { day: 'Thu', visitors: 17600, views: 47200 },
  { day: 'Fri', visitors: 21400, views: 59800 },
  { day: 'Sat', visitors: 18900, views: 52400 },
  { day: 'Sun', visitors: 16530, views: 44510 },
]

// The fictional reporting window ends on Sunday. Aggregate matching weekdays.
function analyticsReport(days: number) {
  const chart = weeklyData.map(({ day, visitors, views }, index) => {
    const occurrences = Math.floor((days + index) / 7)
    return { day, visitors: visitors * occurrences, views: views * occurrences }
  })
  const visitors = chart.reduce((sum, row) => sum + row.visitors, 0)
  const views = chart.reduce((sum, row) => sum + row.views, 0)
  const weeklyViews = weeklyData.reduce((sum, row) => sum + row.views, 0)
  const weeklyVisits = trafficSources.reduce((sum, row) => sum + row.visits, 0)
  const pages = topPages.map(page => ({ ...page, views: Math.round(page.views * views / weeklyViews) }))
  const sources = trafficSources.map(({ source, visits }) => ({
    source,
    visits: Math.round(visits * visitors / weeklyVisits),
    pct: Math.round(100 * visits / weeklyVisits),
  }))
  const kpis = [
    { label: 'Total Visitors', value: visitors.toLocaleString('en-US'), change: '+18.2%', tooltip: 'Visitors in the selected period' },
    { label: 'Page Views', value: views.toLocaleString('en-US'), change: '+22.7%', tooltip: 'Page views in the selected period' },
    { label: 'Bounce Rate', value: '42.3%', change: '-4.1%', tooltip: 'Lower is better' },
    { label: 'Avg. Session', value: '3m 28s', change: '+0:12', tooltip: 'Average time on site' },
  ]
  return { chart, pages, sources, kpis }
}

function TrafficChart({ data }: { data: typeof weeklyData }) {
  const maxViews = Math.max(...data.map(row => row.views))
  return (
    <Card variant="bordered">
      <Card.Body>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4 text-xs text-vui-text-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-vui-primary" />
              Visitors
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-vui-primary opacity-30" />
              Page Views
            </span>
          </div>
          <div className="flex items-end gap-1 pb-2 sm:gap-2" style={{ height: 160 }}>
            {data.map((d) => (
              <div key={d.day} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                <div className="flex w-full items-end gap-0.5" style={{ height: 120 }}
                  role="img" aria-label={`${d.day}: ${d.visitors} visitors, ${d.views} page views`}>
                  <div
                    className="flex-1 rounded-t-sm bg-vui-primary opacity-30"
                    style={{ height: `${(d.views / maxViews) * 100}%` }}
                  />
                  <div
                    className="flex-1 rounded-t-sm bg-vui-primary"
                    style={{ height: `${(d.visitors / maxViews) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-vui-text-muted">{d.day}</span>
              </div>
            ))}
          </div>
        </div>
      </Card.Body>
    </Card>
  )
}

const renderPages = (pages: typeof topPages) => (
  <Card variant="bordered">
    <Card.Body>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-vui-border">
              <th className="pb-3 text-left font-medium text-vui-text-muted">Page</th>
              <th className="pb-3 text-right font-medium text-vui-text-muted">Views</th>
              <th className="pb-3 text-right font-medium text-vui-text-muted">Change</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-vui-border">
            {pages.map((page) => (
              <tr key={page.path}>
                <td className="py-3 font-mono text-vui-primary">{page.path}</td>
                <td className="py-3 text-right font-medium text-vui-text">
                  {page.views.toLocaleString('en-US')}
                </td>
                <td className="py-3 text-right">
                  <Badge variant={page.up ? 'success' : 'danger'} size="sm">
                    {page.change}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card.Body>
  </Card>
)

const renderSources = (sources: ReturnType<typeof analyticsReport>['sources']) => (
  <Card variant="bordered">
    <Card.Body>
      <div className="flex flex-col gap-4">
        {sources.map((src) => (
          <div key={src.source} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-vui-text">{src.source}</span>
              <span className="text-vui-text-muted">
                {src.visits.toLocaleString('en-US')}{' '}
                <span className="text-xs">({src.pct}%)</span>
              </span>
            </div>
            <Progress value={src.pct} size="sm" variant="primary" />
          </div>
        ))}
      </div>
    </Card.Body>
  </Card>
)

export default function AnalyticsExamplePage() {
  const [range, setRange] = useState('7d')
  const [tab, setTab] = useState('chart')
  const { chart, pages, sources, kpis } = analyticsReport(parseInt(range, 10))

  function exportTab() {
    const rows = tab === 'pages'
      ? pages.map(page => ({ Page: page.path, Views: page.views, Change: page.change }))
      : tab === 'sources'
        ? sources.map(source => ({ Source: source.source, Visits: source.visits, Share: `${source.pct}%` }))
        : chart.map(day => ({ Day: day.day, Visitors: day.visitors, 'Page views': day.views }))
    downloadReport(`analytics-${tab}-${range}`, rows)
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Title as="h1" size="xl">
            Analytics
          </Title>
          <p className="mt-2 text-vui-text-muted">
            A site analytics dashboard built with Card, Badge, Progress, Tabs, Tooltip, and Select.
          </p>
        </div>
        <div className="report-actions">
          <Select fullWidth aria-label="Analytics period" value={range} onChange={(e) => setRange(e.target.value)} size="sm">
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </Select>
          <Button size="sm" variant="outline" onClick={exportTab}>
            Export CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label} variant="shadow" size="sm">
            <Card.Body>
              <p className="text-xs font-medium text-vui-text-muted">{kpi.label}</p>
              <p className="mt-1 text-xl font-bold text-vui-text sm:text-2xl">{kpi.value}</p>
              <Tooltip content={kpi.tooltip} placement="bottom">
                <p className="mt-1 inline-block cursor-default text-xs font-medium trend-gain">
                  {kpi.change} vs prev period
                </p>
              </Tooltip>
            </Card.Body>
          </Card>
        ))}
      </div>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: 'chart', label: 'Traffic', children: <TrafficChart data={chart} /> },
          { value: 'pages', label: 'Pages', children: renderPages(pages) },
          { value: 'sources', label: 'Sources', children: renderSources(sources) },
        ]}
      />
    </div>
  )
}
