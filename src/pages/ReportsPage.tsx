import { Download } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ChartTooltip } from '@/components/charts/ChartTooltip'
import { DateRangeFilter } from '@/components/DateRangeFilter'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Tabs } from '@/components/ui/Tabs'
import { revenueSeries } from '@/data/mock'
import { useDateRange } from '@/hooks/useDateRange'
import { downloadCsv } from '@/lib/csv'
import { formatCurrency } from '@/lib/format'
import { useDataStore } from '@/stores/dataStore'
import { toast } from '@/stores/toastStore'

export function ReportsPage() {
  const { range, setRange, months } = useDateRange()
  const [tab, setTab] = useState('revenue')
  const products = useDataStore((state) => state.products)
  const users = useDataStore((state) => state.users)
  const series = useMemo(() => revenueSeries.slice(-months), [months])

  const reportRows =
    tab === 'products'
      ? products.map((product) => ({ name: product.name, sales: product.sales, revenue: product.revenue }))
      : tab === 'users'
        ? users.map((user) => ({ name: user.name, role: user.role, status: user.status }))
        : series.map((item) => ({ month: item.month, revenue: item.revenue, orders: item.orders, users: item.users }))

  return (
    <div>
      <PageHeader
        title="Reports"
        description="Revenue, sales, user, and product reports with export."
        actions={
          <>
            <DateRangeFilter value={range} onChange={setRange} />
            <Button
              variant="outline"
              icon={<Download className="h-4 w-4" />}
              onClick={() => {
                downloadCsv(`nexora-${tab}-report.csv`, reportRows)
                toast('Report exported')
              }}
            >
              Export CSV
            </Button>
          </>
        }
      />
      <Tabs
        tabs={[
          { id: 'revenue', label: 'Revenue reports' },
          { id: 'sales', label: 'Sales reports' },
          { id: 'users', label: 'User reports' },
          { id: 'products', label: 'Product reports' },
        ]}
        value={tab}
        onChange={setTab}
      />
      <Card className="mt-4">
        <CardHeader title={`${tab[0]?.toUpperCase()}${tab.slice(1)} visualization`} />
        <CardBody className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            {tab === 'products' ? (
              <BarChart data={products.slice(0, 8)}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" hide />
                <YAxis />
                <Tooltip content={<ChartTooltip currency />} />
                <Legend />
                <Bar dataKey="revenue" name="Revenue" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              </BarChart>
            ) : (
              <BarChart data={series}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<ChartTooltip currency={tab === 'revenue'} />} />
                <Legend />
                {tab === 'revenue' ? <Bar dataKey="revenue" name="Revenue" fill="#4F46E5" radius={[6, 6, 0, 0]} /> : null}
                {tab === 'sales' ? <Bar dataKey="orders" name="Orders" fill="#7C3AED" radius={[6, 6, 0, 0]} /> : null}
                {tab === 'users' ? <Bar dataKey="users" name="Users" fill="#0EA5E9" radius={[6, 6, 0, 0]} /> : null}
              </BarChart>
            )}
          </ResponsiveContainer>
        </CardBody>
      </Card>
      <Card className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-surface-2 text-xs text-muted uppercase">
            <tr>
              {Object.keys(reportRows[0] ?? { item: '' }).map((key) => (
                <th key={key} className="px-5 py-3 text-left font-medium">{key}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {reportRows.map((row, index) => (
              <tr key={index} className="border-t border-border">
                {Object.values(row).map((value, cell) => (
                  <td key={cell} className="px-5 py-3">
                    {typeof value === 'number' && String(Object.keys(row)[cell]).includes('revenue')
                      ? formatCurrency(value)
                      : String(value)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
