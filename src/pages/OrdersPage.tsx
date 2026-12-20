import type { ColumnDef } from '@tanstack/react-table'
import { Download } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge, statusTone } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { DataTable } from '@/components/ui/DataTable'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { downloadCsv } from '@/lib/csv'
import { formatCurrency, formatDate } from '@/lib/format'
import { useDataStore } from '@/stores/dataStore'
import { toast } from '@/stores/toastStore'
import type { Order, OrderStatus, PaymentStatus } from '@/types'

export function OrdersPage() {
  const orders = useDataStore((state) => state.orders)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [payment, setPayment] = useState('all')
  const navigate = useNavigate()

  const filtered = useMemo(
    () =>
      orders.filter((order) => {
        const matchesStatus = status === 'all' || order.status === status
        const matchesPayment = payment === 'all' || order.paymentStatus === payment
        return matchesStatus && matchesPayment
      }),
    [orders, status, payment],
  )

  const columns = useMemo<ColumnDef<Order, unknown>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'Order',
        cell: ({ row }) => (
          <Link to={`/orders/${row.original.id}`} className="font-medium text-primary">
            {row.original.id}
          </Link>
        ),
      },
      { accessorKey: 'customerName', header: 'Customer' },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Badge tone={statusTone(String(getValue()))}>{String(getValue())}</Badge>,
      },
      {
        accessorKey: 'paymentStatus',
        header: 'Payment',
        cell: ({ getValue }) => <Badge tone={statusTone(String(getValue()))}>{String(getValue())}</Badge>,
      },
      { accessorKey: 'total', header: 'Total', cell: ({ getValue }) => formatCurrency(Number(getValue())) },
      { accessorKey: 'createdAt', header: 'Date', cell: ({ getValue }) => formatDate(String(getValue())) },
      {
        id: 'actions',
        header: '',
        enableSorting: false,
        cell: ({ row }) => (
          <Button size="sm" variant="ghost" onClick={() => navigate(`/orders/${row.original.id}`)}>
            View
          </Button>
        ),
      },
    ],
    [navigate],
  )

  return (
    <div>
      <PageHeader
        title="Orders"
        description="Track fulfillment, payment, and customer orders."
        actions={
          <Button
            variant="outline"
            icon={<Download className="h-4 w-4" />}
            onClick={() => {
              downloadCsv(
                'nexora-orders.csv',
                filtered.map((order) => ({
                  id: order.id,
                  customer: order.customerName,
                  status: order.status,
                  payment: order.paymentStatus,
                  total: order.total,
                  date: order.createdAt,
                })),
              )
              toast('Orders exported')
            }}
          >
            Export orders
          </Button>
        }
      />
      <Card>
        <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row">
          <SearchInput placeholder="Search orders" value={search} onChange={(event) => setSearch(event.target.value)} containerClassName="lg:w-72" />
          <Select
            aria-label="Order status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            options={[
              { label: 'All statuses', value: 'all' },
              { label: 'Pending', value: 'pending' },
              { label: 'Processing', value: 'processing' },
              { label: 'Shipped', value: 'shipped' },
              { label: 'Delivered', value: 'delivered' },
              { label: 'Cancelled', value: 'cancelled' },
            ]}
          />
          <Select
            aria-label="Payment status"
            value={payment}
            onChange={(event) => setPayment(event.target.value)}
            options={[
              { label: 'All payments', value: 'all' },
              { label: 'Paid', value: 'paid' },
              { label: 'Unpaid', value: 'unpaid' },
              { label: 'Refunded', value: 'refunded' },
              { label: 'Failed', value: 'failed' },
            ]}
          />
        </div>
        <DataTable data={filtered} columns={columns} search={search} />
      </Card>
    </div>
  )
}

export function OrderDetailsPage() {
  const { orderId } = useParams()
  const orders = useDataStore((state) => state.orders)
  const upsertOrder = useDataStore((state) => state.upsertOrder)
  const order = orders.find((item) => item.id === orderId)

  if (!order) {
    return (
      <Card>
        <CardBody>
          <p className="text-sm text-muted">Order not found.</p>
          <Link to="/orders" className="mt-3 inline-block text-sm text-primary">Back to orders</Link>
        </CardBody>
      </Card>
    )
  }

  return (
    <div>
      <PageHeader
        title={order.id}
        description={`Placed on ${formatDate(order.createdAt)}`}
        actions={
          <>
            <Select
              aria-label="Update status"
              value={order.status}
              onChange={(event) => {
                upsertOrder({ ...order, status: event.target.value as OrderStatus })
                toast('Order status updated')
              }}
              options={[
                { label: 'Pending', value: 'pending' },
                { label: 'Processing', value: 'processing' },
                { label: 'Shipped', value: 'shipped' },
                { label: 'Delivered', value: 'delivered' },
                { label: 'Cancelled', value: 'cancelled' },
              ]}
            />
            <Select
              aria-label="Update payment"
              value={order.paymentStatus}
              onChange={(event) => {
                upsertOrder({ ...order, paymentStatus: event.target.value as PaymentStatus })
                toast('Payment status updated')
              }}
              options={[
                { label: 'Paid', value: 'paid' },
                { label: 'Unpaid', value: 'unpaid' },
                { label: 'Refunded', value: 'refunded' },
                { label: 'Failed', value: 'failed' },
              ]}
            />
          </>
        }
      />
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader title="Order summary" />
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-surface-2 text-xs text-muted uppercase">
                <tr>
                  <th className="px-5 py-3 text-left">Item</th>
                  <th className="px-5 py-3 text-left">Qty</th>
                  <th className="px-5 py-3 text-left">Price</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item) => (
                  <tr key={item.productId} className="border-t border-border">
                    <td className="px-5 py-3">{item.name}</td>
                    <td className="px-5 py-3">{item.quantity}</td>
                    <td className="px-5 py-3">{formatCurrency(item.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <CardBody className="space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatCurrency(order.subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-muted">Tax</span><span>{formatCurrency(order.tax)}</span></div>
            <div className="flex justify-between"><span className="text-muted">Shipping</span><span>{formatCurrency(order.shipping)}</span></div>
            <div className="flex justify-between font-semibold"><span>Total</span><span>{formatCurrency(order.total)}</span></div>
          </CardBody>
        </Card>
        <div className="space-y-4">
          <Card>
            <CardHeader title="Customer details" />
            <CardBody className="space-y-1 text-sm">
              <p className="font-medium">{order.customerName}</p>
              <p className="text-muted">{order.customerEmail}</p>
              <p className="text-muted">{order.shippingAddress}</p>
              <Link to={`/customers/${order.customerId}`} className="inline-block text-primary">View customer</Link>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Order timeline" />
            <CardBody className="space-y-3">
              {order.timeline.map((step) => (
                <div key={step.label} className="flex items-start gap-3">
                  <span className={`mt-1 h-2.5 w-2.5 rounded-full ${step.done ? 'bg-primary' : 'bg-border'}`} />
                  <div>
                    <p className="text-sm font-medium">{step.label}</p>
                    <p className="text-xs text-muted">{step.done ? formatDate(step.at) : 'Pending'}</p>
                  </div>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  )
}
