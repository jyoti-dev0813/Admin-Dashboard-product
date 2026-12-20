import { zodResolver } from '@hookform/resolvers/zod'
import type { ColumnDef } from '@tanstack/react-table'
import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useParams } from 'react-router-dom'
import { z } from 'zod'
import { PageHeader } from '@/components/layout/PageHeader'
import { Avatar } from '@/components/ui/Avatar'
import { Badge, statusTone } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { DataTable } from '@/components/ui/DataTable'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { formatCurrency, formatDate, uid } from '@/lib/format'
import { useDataStore } from '@/stores/dataStore'
import { toast } from '@/stores/toastStore'
import type { Customer, Status } from '@/types'

const schema = z.object({
  name: z.string().min(2),
  email: z.email(),
  phone: z.string().min(6),
  company: z.string().min(2),
  status: z.enum(['active', 'inactive', 'pending', 'suspended']),
  location: z.string().min(2),
  notes: z.string(),
})

type FormValues = z.infer<typeof schema>

export function CustomersPage() {
  const customers = useDataStore((state) => state.customers)
  const upsertCustomer = useDataStore((state) => state.upsertCustomer)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [editing, setEditing] = useState<Customer | null>(null)
  const [creating, setCreating] = useState(false)

  const filtered = customers.filter((customer) => status === 'all' || customer.status === status)

  const columns = useMemo<ColumnDef<Customer, unknown>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Customer',
        cell: ({ row }) => (
          <Link to={`/customers/${row.original.id}`} className="flex items-center gap-3">
            <Avatar name={row.original.name} size="sm" />
            <span>
              <span className="block font-medium">{row.original.name}</span>
              <span className="block text-xs text-muted">{row.original.email}</span>
            </span>
          </Link>
        ),
      },
      { accessorKey: 'company', header: 'Company' },
      { accessorKey: 'lifetimeValue', header: 'LTV', cell: ({ getValue }) => formatCurrency(Number(getValue())) },
      { accessorKey: 'ordersCount', header: 'Orders' },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Badge tone={statusTone(String(getValue()))}>{String(getValue())}</Badge>,
      },
      {
        id: 'actions',
        header: '',
        enableSorting: false,
        cell: ({ row }) => (
          <Button size="sm" variant="ghost" onClick={() => setEditing(row.original)}>Edit</Button>
        ),
      },
    ],
    [],
  )

  return (
    <div>
      <PageHeader
        title="Customers"
        description="Accounts, lifetime value, and purchase history."
        actions={<Button icon={<Plus className="h-4 w-4" />} onClick={() => setCreating(true)}>Add customer</Button>}
      />
      <Card>
        <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row">
          <SearchInput placeholder="Search customers" value={search} onChange={(event) => setSearch(event.target.value)} containerClassName="lg:w-72" />
          <Select
            aria-label="Customer status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            options={[
              { label: 'All statuses', value: 'all' },
              { label: 'Active', value: 'active' },
              { label: 'Pending', value: 'pending' },
              { label: 'Inactive', value: 'inactive' },
              { label: 'Suspended', value: 'suspended' },
            ]}
          />
        </div>
        <DataTable data={filtered} columns={columns} search={search} />
      </Card>
      <CustomerFormModal
        open={creating || Boolean(editing)}
        customer={editing}
        onClose={() => {
          setCreating(false)
          setEditing(null)
        }}
        onSave={(values) => {
          upsertCustomer({
            id: editing?.id ?? uid('cus'),
            ...values,
            lifetimeValue: editing?.lifetimeValue ?? 0,
            ordersCount: editing?.ordersCount ?? 0,
            lastOrderAt: editing?.lastOrderAt ?? new Date().toISOString().slice(0, 10),
            createdAt: editing?.createdAt ?? new Date().toISOString().slice(0, 10),
          })
          toast(editing ? 'Customer updated' : 'Customer created')
          setCreating(false)
          setEditing(null)
        }}
      />
    </div>
  )
}

export function CustomerProfilePage() {
  const { customerId } = useParams()
  const customer = useDataStore((state) => state.customers.find((item) => item.id === customerId))
  const orders = useDataStore((state) => state.orders.filter((item) => item.customerId === customerId))
  const [editing, setEditing] = useState(false)
  const upsertCustomer = useDataStore((state) => state.upsertCustomer)

  if (!customer) {
    return (
      <Card>
        <CardBody>
          <p className="text-sm text-muted">Customer not found.</p>
          <Link to="/customers" className="mt-3 inline-block text-sm text-primary">Back to customers</Link>
        </CardBody>
      </Card>
    )
  }

  return (
    <div>
      <PageHeader
        title={customer.name}
        description={customer.company}
        actions={<Button variant="outline" onClick={() => setEditing(true)}>Edit customer</Button>}
      />
      <div className="grid gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader title="Customer profile" />
          <CardBody className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
              <Avatar name={customer.name} size="lg" />
              <div>
                <p className="font-medium">{customer.name}</p>
                <Badge tone={statusTone(customer.status)}>{customer.status}</Badge>
              </div>
            </div>
            <p>{customer.email}</p>
            <p>{customer.phone}</p>
            <p>{customer.location}</p>
            <p className="text-muted">{customer.notes}</p>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Lifetime value" />
          <CardBody>
            <p className="text-2xl font-semibold">{formatCurrency(customer.lifetimeValue)}</p>
            <p className="mt-1 text-sm text-muted">{customer.ordersCount} orders · last on {formatDate(customer.lastOrderAt)}</p>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="Customer activity" />
          <CardBody className="space-y-2 text-sm">
            <p>Joined {formatDate(customer.createdAt)}</p>
            <p>Last order {formatDate(customer.lastOrderAt)}</p>
            <p>Status {customer.status}</p>
          </CardBody>
        </Card>
      </div>
      <Card className="mt-4">
        <CardHeader title="Purchase history" />
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-surface-2 text-xs text-muted uppercase">
              <tr>
                <th className="px-5 py-3 text-left">Order</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-left">Total</th>
                <th className="px-5 py-3 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t border-border">
                  <td className="px-5 py-3"><Link to={`/orders/${order.id}`} className="text-primary">{order.id}</Link></td>
                  <td className="px-5 py-3"><Badge tone={statusTone(order.status)}>{order.status}</Badge></td>
                  <td className="px-5 py-3">{formatCurrency(order.total)}</td>
                  <td className="px-5 py-3">{formatDate(order.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <CustomerFormModal
        open={editing}
        customer={customer}
        onClose={() => setEditing(false)}
        onSave={(values) => {
          upsertCustomer({ ...customer, ...values })
          toast('Customer updated')
          setEditing(false)
        }}
      />
    </div>
  )
}

function CustomerFormModal({
  open,
  customer,
  onClose,
  onSave,
}: {
  open: boolean
  customer: Customer | null
  onClose: () => void
  onSave: (values: FormValues) => void
}) {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    values: {
      name: customer?.name ?? '',
      email: customer?.email ?? '',
      phone: customer?.phone ?? '',
      company: customer?.company ?? '',
      status: (customer?.status ?? 'active') as Status,
      location: customer?.location ?? '',
      notes: customer?.notes ?? '',
    },
  })

  return (
    <Modal
      open={open}
      title={customer ? 'Edit customer' : 'Add customer'}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={form.handleSubmit(onSave)}>{customer ? 'Save changes' : 'Create customer'}</Button>
        </>
      }
    >
      <form className="grid gap-3 sm:grid-cols-2">
        <Input label="Name" error={form.formState.errors.name?.message} {...form.register('name')} />
        <Input label="Email" error={form.formState.errors.email?.message} {...form.register('email')} />
        <Input label="Phone" error={form.formState.errors.phone?.message} {...form.register('phone')} />
        <Input label="Company" error={form.formState.errors.company?.message} {...form.register('company')} />
        <Select
          label="Status"
          options={[
            { label: 'Active', value: 'active' },
            { label: 'Pending', value: 'pending' },
            { label: 'Inactive', value: 'inactive' },
            { label: 'Suspended', value: 'suspended' },
          ]}
          {...form.register('status')}
        />
        <Input label="Location" error={form.formState.errors.location?.message} {...form.register('location')} />
        <div className="sm:col-span-2">
          <Textarea label="Notes" {...form.register('notes')} />
        </div>
      </form>
    </Modal>
  )
}
