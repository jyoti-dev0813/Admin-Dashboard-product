import { CreditCard, Percent, Users, Wallet } from 'lucide-react'
import { useMemo } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartTooltip } from '@/components/charts/ChartTooltip'
import { DateRangeFilter } from '@/components/DateRangeFilter'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge, statusTone } from '@/components/ui/Badge'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { StatCard } from '@/components/ui/StatCard'
import { geoDistribution, revenueSeries, seedActivities, seedProducts, seedTransactions } from '@/data/mock'
import { useDateRange } from '@/hooks/useDateRange'
import { formatCurrency, formatDate, formatDateTime, formatNumber } from '@/lib/format'
import { useDataStore } from '@/stores/dataStore'

export function DashboardPage() {
  const { range, setRange, months } = useDateRange()
  const products = useDataStore((state) => state.products)
  const series = useMemo(() => revenueSeries.slice(-months), [months])
  const topProducts = [...(products.length ? products : seedProducts)]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Revenue, growth, and operating activity for the current workspace."
        actions={<DateRangeFilter value={range} onChange={setRange} />}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue" value={formatCurrency(184200)} change={12.4} icon={Wallet} />
        <StatCard label="Total users" value={formatNumber(2940)} change={8.1} icon={Users} />
        <StatCard label="Active subscriptions" value={formatNumber(1286)} change={4.6} icon={CreditCard} />
        <StatCard label="Conversion rate" value="4.2%" change={0.7} icon={Percent} />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Revenue analytics" description="Recognized revenue versus the previous period" />
          <CardBody className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value: number) => `$${Math.round(value / 1000)}k`} />
                <Tooltip content={<ChartTooltip currency />} />
                <Legend />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#4F46E5" fill="#4F46E5" fillOpacity={0.12} />
                <Area type="monotone" dataKey="previous" name="Previous" stroke="#94A3B8" fill="#94A3B8" fillOpacity={0.08} />
              </AreaChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Monthly comparison" description="December versus November" />
          <CardBody className="space-y-4">
            {[
              { label: 'Revenue', current: 184200, previous: 164000 },
              { label: 'Orders', current: 612, previous: 566 },
              { label: 'New users', current: 222, previous: 168 },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-muted">{item.label}</span>
                  <span className="font-medium text-text">
                    {item.label === 'Revenue' ? formatCurrency(item.current) : formatNumber(item.current)}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-surface-2">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${Math.min((item.current / (item.previous * 1.2)) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader title="User growth" description="Active accounts over time" />
          <CardBody className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<ChartTooltip />} />
                <Legend />
                <Line type="monotone" dataKey="users" name="Users" stroke="#7C3AED" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Sales performance" description="Orders closed each month" />
          <CardBody className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={series}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<ChartTooltip />} />
                <Legend />
                <Bar dataKey="orders" name="Orders" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Recent transactions" description="Latest payments across the workspace" />
          <div className="max-w-full overflow-x-auto">
            <table className="min-w-[640px] text-sm">
              <thead className="bg-surface-2 text-xs text-muted uppercase">
                <tr>
                  <th className="px-5 py-3 text-left font-medium">ID</th>
                  <th className="px-5 py-3 text-left font-medium">Customer</th>
                  <th className="px-5 py-3 text-left font-medium">Amount</th>
                  <th className="px-5 py-3 text-left font-medium">Status</th>
                  <th className="px-5 py-3 text-left font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {seedTransactions.map((item) => (
                  <tr key={item.id} className="border-t border-border">
                    <td className="px-5 py-3 font-medium">{item.id}</td>
                    <td className="px-5 py-3">{item.customer}</td>
                    <td className="px-5 py-3">{formatCurrency(item.amount)}</td>
                    <td className="px-5 py-3">
                      <Badge tone={statusTone(item.status)}>{item.status}</Badge>
                    </td>
                    <td className="px-5 py-3 text-muted">{formatDate(item.date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card>
          <CardHeader title="Recent activities" />
          <CardBody className="space-y-4">
            {seedActivities.map((item) => (
              <div key={item.id} className="border-l-2 border-primary/30 pl-3">
                <p className="text-sm text-text">
                  <span className="font-medium">{item.actor}</span> {item.action} {item.target}
                </p>
                <p className="text-xs text-muted">{formatDateTime(item.at)}</p>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader title="Top performing products" />
          <CardBody className="space-y-3">
            {topProducts.map((product) => (
              <div key={product.id} className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-text">{product.name}</p>
                  <p className="text-xs text-muted">{product.sales} sales</p>
                </div>
                <p className="text-sm font-medium">{formatCurrency(product.revenue)}</p>
              </div>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Geographic distribution" description="Share of revenue by region" />
          <CardBody className="space-y-3">
            {geoDistribution.map((item) => (
              <div key={item.region}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{item.region}</span>
                  <span className="text-muted">
                    {item.value}% · {formatCurrency(item.revenue)}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-surface-2">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
