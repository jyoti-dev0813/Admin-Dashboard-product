import { zodResolver } from '@hookform/resolvers/zod'
import type { ColumnDef } from '@tanstack/react-table'
import { LayoutGrid, List, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { PageHeader } from '@/components/layout/PageHeader'
import { Badge, statusTone } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardBody } from '@/components/ui/Card'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { DataTable } from '@/components/ui/DataTable'
import { Drawer } from '@/components/ui/Drawer'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { formatCurrency, uid } from '@/lib/format'
import { useDataStore } from '@/stores/dataStore'
import { toast } from '@/stores/toastStore'
import type { Product, StockStatus } from '@/types'

const schema = z.object({
  name: z.string().min(2),
  sku: z.string().min(2),
  category: z.string().min(2),
  price: z.number().min(1),
  stock: z.number().min(0),
  description: z.string().min(8),
})

type FormValues = z.infer<typeof schema>

function stockStatus(stock: number): StockStatus {
  if (stock <= 0) return 'out_of_stock'
  if (stock < 20) return 'low_stock'
  return 'in_stock'
}

export function ProductsPage() {
  const products = useDataStore((state) => state.products)
  const upsertProduct = useDataStore((state) => state.upsertProduct)
  const deleteProducts = useDataStore((state) => state.deleteProducts)
  const [view, setView] = useState<'table' | 'grid'>('table')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [stock, setStock] = useState('all')
  const [selected, setSelected] = useState<Product[]>([])
  const [editing, setEditing] = useState<Product | null>(null)
  const [creating, setCreating] = useState(false)
  const [viewing, setViewing] = useState<Product | null>(null)
  const [pendingDelete, setPendingDelete] = useState<string[] | null>(null)

  const categories = useMemo(() => ['all', ...new Set(products.map((product) => product.category))], [products])
  const filtered = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = category === 'all' || product.category === category
        const matchesStock = stock === 'all' || product.status === stock
        const matchesSearch = `${product.name} ${product.sku}`.toLowerCase().includes(search.toLowerCase())
        return matchesCategory && matchesStock && matchesSearch
      }),
    [products, category, stock, search],
  )

  const columns = useMemo<ColumnDef<Product, unknown>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Product',
        cell: ({ row }) => (
          <button type="button" className="flex items-center gap-3 text-left" onClick={() => setViewing(row.original)}>
            <span className="h-9 w-9 rounded-md" style={{ background: `hsl(${row.original.imageHue} 70% 92%)` }} />
            <span>
              <span className="block font-medium">{row.original.name}</span>
              <span className="block text-xs text-muted">{row.original.sku}</span>
            </span>
          </button>
        ),
      },
      { accessorKey: 'category', header: 'Category' },
      { accessorKey: 'price', header: 'Price', cell: ({ getValue }) => formatCurrency(Number(getValue())) },
      { accessorKey: 'stock', header: 'Inventory' },
      {
        accessorKey: 'status',
        header: 'Stock',
        cell: ({ getValue }) => <Badge tone={statusTone(String(getValue()))}>{String(getValue()).replace('_', ' ')}</Badge>,
      },
      {
        id: 'actions',
        header: 'Actions',
        enableSorting: false,
        cell: ({ row }) => (
          <div className="flex gap-2">
            <Button size="sm" variant="ghost" onClick={() => setEditing(row.original)}>Edit</Button>
            <Button size="sm" variant="ghost" onClick={() => setPendingDelete([row.original.id])}>Delete</Button>
          </div>
        ),
      },
    ],
    [],
  )

  return (
    <div>
      <PageHeader
        title="Products"
        description="Catalog, pricing, and inventory across the workspace."
        actions={
          <>
            <Button variant={view === 'table' ? 'secondary' : 'outline'} icon={<List className="h-4 w-4" />} onClick={() => setView('table')}>
              Table
            </Button>
            <Button variant={view === 'grid' ? 'secondary' : 'outline'} icon={<LayoutGrid className="h-4 w-4" />} onClick={() => setView('grid')}>
              Grid
            </Button>
            <Button icon={<Plus className="h-4 w-4" />} onClick={() => setCreating(true)}>Add product</Button>
          </>
        }
      />
      <div className="mb-4 flex flex-col gap-3 lg:flex-row">
        <SearchInput placeholder="Search products" value={search} onChange={(event) => setSearch(event.target.value)} containerClassName="lg:w-72" />
        <Select aria-label="Category" value={category} onChange={(event) => setCategory(event.target.value)} options={categories.map((item) => ({ label: item === 'all' ? 'All categories' : item, value: item }))} />
        <Select
          aria-label="Stock"
          value={stock}
          onChange={(event) => setStock(event.target.value)}
          options={[
            { label: 'All stock', value: 'all' },
            { label: 'In stock', value: 'in_stock' },
            { label: 'Low stock', value: 'low_stock' },
            { label: 'Out of stock', value: 'out_of_stock' },
          ]}
        />
        {selected.length > 0 ? (
          <Button variant="danger" className="lg:ml-auto" onClick={() => setPendingDelete(selected.map((item) => item.id))}>
            Delete selected
          </Button>
        ) : null}
      </div>

      {view === 'table' ? (
        <Card>
          <DataTable data={filtered} columns={columns} search="" selectable onSelectionChange={setSelected} />
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product) => (
            <Card key={product.id}>
              <div className="h-28 rounded-t-xl" style={{ background: `linear-gradient(180deg, hsl(${product.imageHue} 70% 94%), hsl(${product.imageHue} 40% 88%))` }} />
              <CardBody>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-xs text-muted">{product.sku}</p>
                  </div>
                  <Badge tone={statusTone(product.status)}>{product.status.replace('_', ' ')}</Badge>
                </div>
                <p className="mt-3 text-sm text-muted">{product.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-semibold">{formatCurrency(product.price)}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => setViewing(product)}>Details</Button>
                    <Button size="sm" variant="ghost" onClick={() => setEditing(product)}>Edit</Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}

      <ProductFormModal
        open={creating || Boolean(editing)}
        product={editing}
        onClose={() => {
          setCreating(false)
          setEditing(null)
        }}
        onSave={(values) => {
          const next: Product = {
            id: editing?.id ?? uid('prd'),
            ...values,
            status: stockStatus(values.stock),
            sales: editing?.sales ?? 0,
            revenue: editing?.revenue ?? 0,
            imageHue: editing?.imageHue ?? 242,
            createdAt: editing?.createdAt ?? new Date().toISOString().slice(0, 10),
          }
          upsertProduct(next)
          toast(editing ? 'Product updated' : 'Product created')
          setCreating(false)
          setEditing(null)
        }}
      />

      <Drawer open={Boolean(viewing)} title="Product details" onClose={() => setViewing(null)}>
        {viewing ? (
          <div className="space-y-3 text-sm">
            <div className="h-28 rounded-lg" style={{ background: `hsl(${viewing.imageHue} 70% 92%)` }} />
            <p className="text-lg font-semibold">{viewing.name}</p>
            <p className="text-muted">{viewing.description}</p>
            <p>SKU: {viewing.sku}</p>
            <p>Category: {viewing.category}</p>
            <p>Price: {formatCurrency(viewing.price)}</p>
            <p>Inventory: {viewing.stock}</p>
            <p>Sales: {viewing.sales}</p>
            <Button variant="outline" onClick={() => { setEditing(viewing); setViewing(null) }}>Edit product</Button>
          </div>
        ) : null}
      </Drawer>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete products"
        description="Selected products will be removed from local demo data."
        onClose={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) deleteProducts(pendingDelete)
          toast('Products deleted')
          setPendingDelete(null)
        }}
      />
    </div>
  )
}

function ProductFormModal({
  open,
  product,
  onClose,
  onSave,
}: {
  open: boolean
  product: Product | null
  onClose: () => void
  onSave: (values: FormValues) => void
}) {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    values: {
      name: product?.name ?? '',
      sku: product?.sku ?? '',
      category: product?.category ?? 'Software',
      price: product?.price ?? 49,
      stock: product?.stock ?? 10,
      description: product?.description ?? '',
    },
  })

  return (
    <Modal
      open={open}
      title={product ? 'Edit product' : 'Add product'}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={form.handleSubmit(onSave)}>{product ? 'Save changes' : 'Create product'}</Button>
        </>
      }
    >
      <form className="grid gap-3 sm:grid-cols-2">
        <Input label="Name" error={form.formState.errors.name?.message} {...form.register('name')} />
        <Input label="SKU" error={form.formState.errors.sku?.message} {...form.register('sku')} />
        <Select
          label="Category"
          options={['Software', 'Security', 'Marketing', 'Infrastructure', 'Design', 'Finance'].map((item) => ({ label: item, value: item }))}
          {...form.register('category')}
        />
        <Input label="Price" type="number" error={form.formState.errors.price?.message} {...form.register('price', { valueAsNumber: true })} />
        <Input label="Inventory" type="number" error={form.formState.errors.stock?.message} {...form.register('stock', { valueAsNumber: true })} />
        <div className="sm:col-span-2">
          <Textarea label="Description" error={form.formState.errors.description?.message} {...form.register('description')} />
        </div>
      </form>
    </Modal>
  )
}
