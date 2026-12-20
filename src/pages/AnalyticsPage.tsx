import { Download } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartTooltip } from '@/components/charts/ChartTooltip'
import { DateRangeFilter } from '@/components/DateRangeFilter'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Select } from '@/components/ui/Select'
import {
  acquisitionSeries,
  conversionSeries,
  retentionSeries,
  revenueSeries,
  trafficSources,
  yearlyPerformance,
} from '@/data/mock'
import { useDateRange } from '@/hooks/useDateRange'
import { downloadCsv } from '@/lib/csv'
import { toast } from '@/stores/toastStore'

const pieColors = ['#4F46E5', '#7C3AED', '#0EA5E9', '#10B981', '#F59E0B']

export function AnalyticsPage() {
  const { range, setRange, months } = useDateRange()
  const [segment, setSegment] = useState('all')
  const series = useMemo(() => revenueSeries.slice(-months), [months])

  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Acquisition, conversion, retention, and revenue performance."
        actions={
          <>
            <Select
              aria-label="Segment"
              value={segment}
              onChange={(event) => setSegment(event.target.value)}
              options={[
                { label: 'All segments', value: 'all' },
                { label: 'Self-serve', value: 'self' },
                { label: 'Enterprise', value: 'enterprise' },
              ]}
            />
            <DateRangeFilter value={range} onChange={setRange} />
            <Button
              variant="outline"
              icon={<Download className="h-4 w-4" />}
              onClick={() => {
                downloadCsv('nexora-analytics.csv', series)
                toast('Analytics report downloaded')
              }}
            >
              Download report
            </Button>
          </>
        }
      />
      <p className="mb-4 text-xs text-muted">Showing {segment === 'all' ? 'all segments' : segment} for the selected range.</p>
      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader title="Revenue analytics" />
          <CardBody className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={(value: number) => `$${Math.round(value / 1000)}k`} />
                <Tooltip content={<ChartTooltip currency />} />
                <Legend />
                <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#4F46E5" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Customer acquisition" />
          <CardBody className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={acquisitionSeries}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<ChartTooltip />} />
                <Legend />
                <Bar dataKey="organic" name="Organic" stackId="a" fill="#4F46E5" />
                <Bar dataKey="paid" name="Paid" stackId="a" fill="#7C3AED" />
                <Bar dataKey="referral" name="Referral" stackId="a" fill="#0EA5E9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Sales conversion" />
          <CardBody className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={conversionSeries}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<ChartTooltip />} />
                <Legend />
                <Line type="monotone" dataKey="rate" name="Conversion %" stroke="#7C3AED" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="User retention" />
          <CardBody className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={retentionSeries}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<ChartTooltip />} />
                <Legend />
                <Line type="monotone" dataKey="retention" name="Retention %" stroke="#10B981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Traffic sources" />
          <CardBody className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={trafficSources} dataKey="value" nameKey="name" innerRadius={58} outerRadius={88} paddingAngle={3}>
                  {trafficSources.map((item, index) => (
                    <Cell key={item.name} fill={pieColors[index % pieColors.length]} />
                  ))}
                </Pie>
                <Tooltip content={<ChartTooltip />} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Monthly performance" />
          <CardBody className="h-72">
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
      <Card className="mt-4">
        <CardHeader title="Yearly performance" />
        <CardBody className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={yearlyPerformance}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip content={<ChartTooltip currency />} />
              <Legend />
              <Bar dataKey="revenue" name="Revenue" fill="#4F46E5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>
    </div>
  )
}
