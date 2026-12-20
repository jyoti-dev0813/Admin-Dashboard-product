import { zodResolver } from '@hookform/resolvers/zod'
import type { ColumnDef } from '@tanstack/react-table'
import { Download, Plus, Trash2, UserRound } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { PageHeader } from '@/components/layout/PageHeader'
import { Avatar } from '@/components/ui/Avatar'
import { Badge, statusTone } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { DataTable } from '@/components/ui/DataTable'
import { Drawer } from '@/components/ui/Drawer'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { SearchInput } from '@/components/ui/SearchInput'
import { Select } from '@/components/ui/Select'
import { downloadCsv } from '@/lib/csv'
import { formatDate, formatDateTime, uid } from '@/lib/format'
import { useDataStore } from '@/stores/dataStore'
import { toast } from '@/stores/toastStore'
import type { Role, Status, User } from '@/types'

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.email('Enter a valid email'),
  role: z.enum(['admin', 'manager', 'editor', 'viewer']),
  status: z.enum(['active', 'inactive', 'pending', 'suspended']),
  phone: z.string().min(6, 'Phone is required'),
  department: z.string().min(2, 'Department is required'),
  location: z.string().min(2, 'Location is required'),
})

type FormValues = z.infer<typeof schema>

export function UsersPage() {
  const users = useDataStore((state) => state.users)
  const upsertUser = useDataStore((state) => state.upsertUser)
  const deleteUsers = useDataStore((state) => state.deleteUsers)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [role, setRole] = useState('all')
  const [selected, setSelected] = useState<User[]>([])
  const [editing, setEditing] = useState<User | null>(null)
  const [creating, setCreating] = useState(false)
  const [viewing, setViewing] = useState<User | null>(null)
  const [pendingDelete, setPendingDelete] = useState<string[] | null>(null)

  const filtered = useMemo(
    () =>
      users.filter((user) => {
        const matchesStatus = status === 'all' || user.status === status
        const matchesRole = role === 'all' || user.role === role
        return matchesStatus && matchesRole
      }),
    [users, status, role],
  )

  const columns = useMemo<ColumnDef<User, unknown>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'User',
        cell: ({ row }) => (
          <button type="button" className="flex items-center gap-3 text-left" onClick={() => setViewing(row.original)}>
            <Avatar name={row.original.name} size="sm" />
            <span>
              <span className="block font-medium">{row.original.name}</span>
              <span className="block text-xs text-muted">{row.original.email}</span>
            </span>
          </button>
        ),
      },
      { accessorKey: 'role', header: 'Role', cell: ({ getValue }) => <span className="capitalize">{String(getValue())}</span> },
      { accessorKey: 'department', header: 'Department' },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <Badge tone={statusTone(String(getValue()))}>{String(getValue())}</Badge>,
      },
      { accessorKey: 'location', header: 'Location' },
      {
        id: 'actions',
        header: 'Actions',
        enableSorting: false,
        cell: ({ row }) => (
          <div className="flex gap-2">
            <Button size="sm" variant="ghost" onClick={() => setViewing(row.original)}>
              View
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setEditing(row.original)}>
              Edit
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setPendingDelete([row.original.id])}>
              Delete
            </Button>
          </div>
        ),
      },
    ],
    [],
  )

  function exportRows(rows: User[]) {
    downloadCsv(
      'nexora-users.csv',
      rows.map((user) => ({
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
        department: user.department,
        location: user.location,
      })),
    )
    toast('Users exported')
  }

  return (
    <div>
      <PageHeader
        title="Users"
        description="Manage workspace members, roles, and access."
        actions={
          <>
            <Button variant="outline" icon={<Download className="h-4 w-4" />} onClick={() => exportRows(filtered)}>
              Export CSV
            </Button>
            <Button icon={<Plus className="h-4 w-4" />} onClick={() => setCreating(true)}>
              Add user
            </Button>
          </>
        }
      />
      <Card>
        <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row">
          <SearchInput placeholder="Search users" value={search} onChange={(event) => setSearch(event.target.value)} containerClassName="lg:w-72" />
          <Select
            aria-label="Filter status"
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
          <Select
            aria-label="Filter role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            options={[
              { label: 'All roles', value: 'all' },
              { label: 'Admin', value: 'admin' },
              { label: 'Manager', value: 'manager' },
              { label: 'Editor', value: 'editor' },
              { label: 'Viewer', value: 'viewer' },
            ]}
          />
          {selected.length > 0 ? (
            <div className="flex gap-2 lg:ml-auto">
              <Button variant="outline" size="sm" onClick={() => exportRows(selected)}>
                Export selected
              </Button>
              <Button variant="danger" size="sm" icon={<Trash2 className="h-4 w-4" />} onClick={() => setPendingDelete(selected.map((user) => user.id))}>
                Delete selected
              </Button>
            </div>
          ) : null}
        </div>
        <DataTable data={filtered} columns={columns} search={search} selectable onSelectionChange={setSelected} emptyTitle="No users found" emptyDescription="Adjust filters or add a new member." />
      </Card>

      <UserFormModal
        open={creating || Boolean(editing)}
        user={editing}
        onClose={() => {
          setCreating(false)
          setEditing(null)
        }}
        onSave={(values) => {
          const next: User = {
            id: editing?.id ?? uid('usr'),
            ...values,
            lastActive: editing?.lastActive ?? new Date().toISOString(),
            createdAt: editing?.createdAt ?? new Date().toISOString().slice(0, 10),
          }
          upsertUser(next)
          toast(editing ? 'User updated' : 'User created')
          setCreating(false)
          setEditing(null)
        }}
      />

      <Drawer open={Boolean(viewing)} title="User details" onClose={() => setViewing(null)}>
        {viewing ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar name={viewing.name} size="lg" />
              <div>
                <p className="font-semibold">{viewing.name}</p>
                <p className="text-sm text-muted">{viewing.email}</p>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div><dt className="text-muted">Role</dt><dd className="capitalize">{viewing.role}</dd></div>
              <div><dt className="text-muted">Status</dt><dd className="capitalize">{viewing.status}</dd></div>
              <div><dt className="text-muted">Department</dt><dd>{viewing.department}</dd></div>
              <div><dt className="text-muted">Location</dt><dd>{viewing.location}</dd></div>
              <div><dt className="text-muted">Phone</dt><dd>{viewing.phone}</dd></div>
              <div><dt className="text-muted">Joined</dt><dd>{formatDate(viewing.createdAt)}</dd></div>
              <div className="col-span-2"><dt className="text-muted">Last active</dt><dd>{formatDateTime(viewing.lastActive)}</dd></div>
            </dl>
            <Button
              variant="outline"
              icon={<UserRound className="h-4 w-4" />}
              onClick={() => {
                setEditing(viewing)
                setViewing(null)
              }}
            >
              Edit user
            </Button>
          </div>
        ) : null}
      </Drawer>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete users"
        description="This removes the selected users from local demo data."
        confirmLabel="Delete"
        onClose={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) deleteUsers(pendingDelete)
          toast('Users deleted')
          setPendingDelete(null)
          setSelected([])
        }}
      />
    </div>
  )
}

function UserFormModal({
  open,
  user,
  onClose,
  onSave,
}: {
  open: boolean
  user: User | null
  onClose: () => void
  onSave: (values: FormValues) => void
}) {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    values: {
      name: user?.name ?? '',
      email: user?.email ?? '',
      role: user?.role ?? 'viewer',
      status: user?.status ?? 'pending',
      phone: user?.phone ?? '',
      department: user?.department ?? '',
      location: user?.location ?? '',
    },
  })

  return (
    <Modal
      open={open}
      title={user ? 'Edit user' : 'Add user'}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={form.handleSubmit(onSave)}>{user ? 'Save changes' : 'Create user'}</Button>
        </>
      }
    >
      <form className="grid gap-3 sm:grid-cols-2" onSubmit={form.handleSubmit(onSave)}>
        <Input label="Name" error={form.formState.errors.name?.message} {...form.register('name')} />
        <Input label="Email" error={form.formState.errors.email?.message} {...form.register('email')} />
        <Select label="Role" error={form.formState.errors.role?.message} options={roleOptions} {...form.register('role')} />
        <Select label="Status" error={form.formState.errors.status?.message} options={statusOptions} {...form.register('status')} />
        <Input label="Phone" error={form.formState.errors.phone?.message} {...form.register('phone')} />
        <Input label="Department" error={form.formState.errors.department?.message} {...form.register('department')} />
        <div className="sm:col-span-2">
          <Input label="Location" error={form.formState.errors.location?.message} {...form.register('location')} />
        </div>
      </form>
    </Modal>
  )
}

const roleOptions: { label: string; value: Role }[] = [
  { label: 'Admin', value: 'admin' },
  { label: 'Manager', value: 'manager' },
  { label: 'Editor', value: 'editor' },
  { label: 'Viewer', value: 'viewer' },
]

const statusOptions: { label: string; value: Status }[] = [
  { label: 'Active', value: 'active' },
  { label: 'Pending', value: 'pending' },
  { label: 'Inactive', value: 'inactive' },
  { label: 'Suspended', value: 'suspended' },
]
