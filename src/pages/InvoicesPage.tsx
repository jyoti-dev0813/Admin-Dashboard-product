import type { ColumnDef } from '@tanstack/react-table'
import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge, statusTone } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { DataTable } from '@/components/ui/DataTable'
import { DatePicker } from '@/components/ui/DatePicker'
import { Input } from '@/components/ui/Input'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { formatCurrency, formatDate, uid } from '@/lib/format'
import { invoiceTotals, useDataStore } from '@/stores/dataStore'
import { toast } from '@/stores/toastStore'
import type { Invoice, InvoiceLine, InvoiceStatus, PaymentStatus } from '@/types'

export function InvoicesPage() {
  const invoices = useDataStore((state) => state.invoices)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const filtered = invoices.filter((invoice) => status === 'all' || invoice.status === status)

  const columns = useMemo<ColumnDef<Invoice, unknown>[]>(
    () => [
      {
        accessorKey: 'number',
        header: 'Invoice',
        cell: ({ row }) => <Link to={`/invoices/${row.original.id}`} className="font-medium text-primary">{row.original.number}</Link>,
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
      {
        id: 'total',
        header: 'Total',
        accessorFn: (row) => invoiceTotals(row).total,
        cell: ({ row }) => formatCurrency(invoiceTotals(row.original).total),
      },
      { accessorKey: 'dueDate', header: 'Due', cell: ({ getValue }) => formatDate(String(getValue())) },
    ],
    [],
  )

  return (
    <div>
      <PageHeader
        title="Invoices"
        description="Create, preview, and track customer invoices."
        actions={
          <Link to="/invoices/new" className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3.5 text-sm font-medium text-white hover:bg-primary-hover">
            <Plus className="h-4 w-4" />
            Create invoice
          </Link>
        }
      />
      <Card>
        <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row">
          <SearchInput placeholder="Search invoices" value={search} onChange={(event) => setSearch(event.target.value)} containerClassName="lg:w-72" />
          <Select
            aria-label="Invoice status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            options={[
              { label: 'All statuses', value: 'all' },
              { label: 'Draft', value: 'draft' },
              { label: 'Sent', value: 'sent' },
              { label: 'Paid', value: 'paid' },
              { label: 'Overdue', value: 'overdue' },
              { label: 'Cancelled', value: 'cancelled' },
            ]}
          />
        </div>
        <DataTable data={filtered} columns={columns} search={search} />
      </Card>
    </div>
  )
}

export function InvoiceDetailsPage() {
  const { invoiceId } = useParams()
  const invoice = useDataStore((state) => state.invoices.find((item) => item.id === invoiceId))
  const upsertInvoice = useDataStore((state) => state.upsertInvoice)

  if (!invoice) {
    return <p className="text-sm text-muted">Invoice not found.</p>
  }

  const totals = invoiceTotals(invoice)

  return (
    <div>
      <PageHeader
        title={invoice.number}
        description={invoice.customerName}
        actions={
          <>
            <Link to={`/invoices/${invoice.id}/edit`} className="inline-flex h-9 items-center rounded-md border border-border bg-surface px-3.5 text-sm font-medium text-text hover:bg-surface-2">Edit</Link>
            <Button variant="outline" onClick={() => window.print()}>Print invoice</Button>
            <Button
              onClick={() => {
                window.print()
                toast('Use the print dialog to save as PDF', 'info')
              }}
            >
              Download PDF
            </Button>
          </>
        }
      />
      <div className="mb-4 flex flex-wrap gap-2 no-print">
        <Select
          aria-label="Invoice status"
          value={invoice.status}
          onChange={(event) => {
            upsertInvoice({ ...invoice, status: event.target.value as InvoiceStatus })
            toast('Invoice status updated')
          }}
          options={[
            { label: 'Draft', value: 'draft' },
            { label: 'Sent', value: 'sent' },
            { label: 'Paid', value: 'paid' },
            { label: 'Overdue', value: 'overdue' },
            { label: 'Cancelled', value: 'cancelled' },
          ]}
        />
        <Select
          aria-label="Payment status"
          value={invoice.paymentStatus}
          onChange={(event) => {
            upsertInvoice({ ...invoice, paymentStatus: event.target.value as PaymentStatus })
            toast('Payment status updated')
          }}
          options={[
            { label: 'Paid', value: 'paid' },
            { label: 'Unpaid', value: 'unpaid' },
            { label: 'Refunded', value: 'refunded' },
            { label: 'Failed', value: 'failed' },
          ]}
        />
      </div>
      <InvoicePreview invoice={invoice} totals={totals} />
    </div>
  )
}

export function InvoiceEditorPage() {
  const { invoiceId } = useParams()
  const navigate = useNavigate()
  const invoices = useDataStore((state) => state.invoices)
  const customers = useDataStore((state) => state.customers)
  const upsertInvoice = useDataStore((state) => state.upsertInvoice)
  const existing = invoices.find((item) => item.id === invoiceId)
  const [invoice, setInvoice] = useState<Invoice>(
    existing ?? {
      id: uid('inv'),
      number: `INV-${2050 + invoices.length}`,
      customerId: customers[0]?.id ?? '',
      customerName: customers[0]?.name ?? '',
      customerEmail: customers[0]?.email ?? '',
      customerAddress: customers[0]?.location ?? '',
      status: 'draft',
      paymentStatus: 'unpaid',
      issueDate: new Date().toISOString().slice(0, 10),
      dueDate: new Date().toISOString().slice(0, 10),
      items: [{ id: uid('ln'), description: '', quantity: 1, rate: 0 }],
      taxRate: 8,
      discount: 0,
      notes: '',
    },
  )

  const totals = invoiceTotals(invoice)

  function updateItem(id: string, patch: Partial<InvoiceLine>) {
    setInvoice((current) => ({
      ...current,
      items: current.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }))
  }

  return (
    <div>
      <PageHeader title={existing ? `Edit ${existing.number}` : 'Create invoice'} description="Line items, tax, and discount calculate automatically." />
      <div className="grid gap-4 xl:grid-cols-3">
        <Card className="p-5 xl:col-span-2">
          <div className="grid gap-3 sm:grid-cols-2">
            <Select
              label="Customer"
              value={invoice.customerId}
              onChange={(event) => {
                const customer = customers.find((item) => item.id === event.target.value)
                if (!customer) return
                setInvoice((current) => ({
                  ...current,
                  customerId: customer.id,
                  customerName: customer.name,
                  customerEmail: customer.email,
                  customerAddress: customer.location,
                }))
              }}
              options={customers.map((customer) => ({ label: customer.name, value: customer.id }))}
            />
            <Input label="Invoice number" value={invoice.number} onChange={(event) => setInvoice({ ...invoice, number: event.target.value })} />
            <DatePicker label="Issue date" value={invoice.issueDate} onChange={(event) => setInvoice({ ...invoice, issueDate: event.target.value })} />
            <DatePicker label="Due date" value={invoice.dueDate} onChange={(event) => setInvoice({ ...invoice, dueDate: event.target.value })} />
          </div>
          <div className="mt-5 space-y-3">
            {invoice.items.map((item) => (
              <div key={item.id} className="grid gap-2 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <Input label="Description" value={item.description} onChange={(event) => updateItem(item.id, { description: event.target.value })} />
                </div>
                <div className="sm:col-span-2">
                  <Input label="Qty" type="number" value={item.quantity} onChange={(event) => updateItem(item.id, { quantity: Number(event.target.value) })} />
                </div>
                <div className="sm:col-span-3">
                  <Input label="Rate" type="number" value={item.rate} onChange={(event) => updateItem(item.id, { rate: Number(event.target.value) })} />
                </div>
                <div className="flex items-end sm:col-span-1">
                  <Button
                    variant="ghost"
                    onClick={() => setInvoice((current) => ({ ...current, items: current.items.filter((line) => line.id !== item.id) }))}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ))}
            <Button
              variant="outline"
              onClick={() => setInvoice((current) => ({ ...current, items: [...current.items, { id: uid('ln'), description: '', quantity: 1, rate: 0 }] }))}
            >
              Add line item
            </Button>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Input label="Tax rate %" type="number" value={invoice.taxRate} onChange={(event) => setInvoice({ ...invoice, taxRate: Number(event.target.value) })} />
            <Input label="Discount" type="number" value={invoice.discount} onChange={(event) => setInvoice({ ...invoice, discount: Number(event.target.value) })} />
          </div>
          <div className="mt-4">
            <Textarea label="Notes" value={invoice.notes} onChange={(event) => setInvoice({ ...invoice, notes: event.target.value })} />
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="text-sm font-semibold">Totals</h3>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-muted">Discount</span><span>{formatCurrency(totals.discount)}</span></div>
            <div className="flex justify-between"><span className="text-muted">Tax</span><span>{formatCurrency(totals.tax)}</span></div>
            <div className="flex justify-between font-semibold"><span>Total</span><span>{formatCurrency(totals.total)}</span></div>
          </div>
          <Button
            className="mt-5 w-full"
            onClick={() => {
              upsertInvoice(invoice)
              toast(existing ? 'Invoice updated' : 'Invoice created')
              navigate(`/invoices/${invoice.id}`)
            }}
          >
            Save invoice
          </Button>
        </Card>
      </div>
    </div>
  )
}

function InvoicePreview({
  invoice,
  totals,
}: {
  invoice: Invoice
  totals: { subtotal: number; discount: number; tax: number; total: number }
}) {
  return (
    <Card className="invoice-print p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        <div>
          <p className="text-lg font-semibold">Nexora Admin</p>
          <p className="text-sm text-muted">Invoice preview</p>
        </div>
        <div className="text-sm">
          <p className="font-medium">{invoice.number}</p>
          <p>Issued {formatDate(invoice.issueDate)}</p>
          <p>Due {formatDate(invoice.dueDate)}</p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-xs tracking-wide text-muted uppercase">Bill to</p>
          <p className="mt-1 font-medium">{invoice.customerName}</p>
          <p className="text-sm text-muted">{invoice.customerEmail}</p>
          <p className="text-sm text-muted">{invoice.customerAddress}</p>
        </div>
        <div className="sm:text-right">
          <Badge tone={statusTone(invoice.status)}>{invoice.status}</Badge>
        </div>
      </div>
      <table className="mt-6 min-w-full text-sm">
        <thead className="border-b border-border text-xs text-muted uppercase">
          <tr>
            <th className="py-2 text-left">Description</th>
            <th className="py-2 text-left">Qty</th>
            <th className="py-2 text-left">Rate</th>
            <th className="py-2 text-right">Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item) => (
            <tr key={item.id} className="border-b border-border">
              <td className="py-2">{item.description}</td>
              <td className="py-2">{item.quantity}</td>
              <td className="py-2">{formatCurrency(item.rate)}</td>
              <td className="py-2 text-right">{formatCurrency(item.quantity * item.rate)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 ml-auto max-w-xs space-y-1 text-sm">
        <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatCurrency(totals.subtotal)}</span></div>
        <div className="flex justify-between"><span className="text-muted">Discount</span><span>{formatCurrency(totals.discount)}</span></div>
        <div className="flex justify-between"><span className="text-muted">Tax</span><span>{formatCurrency(totals.tax)}</span></div>
        <div className="flex justify-between font-semibold"><span>Total</span><span>{formatCurrency(totals.total)}</span></div>
      </div>
      {invoice.notes ? <p className="mt-6 text-sm text-muted">{invoice.notes}</p> : null}
    </Card>
  )
}
