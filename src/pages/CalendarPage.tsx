import { Plus } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card, CardBody } from '@/components/ui/Card'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { DatePicker } from '@/components/ui/DatePicker'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Select } from '@/components/ui/Select'
import { Tabs } from '@/components/ui/Tabs'
import { Textarea } from '@/components/ui/Textarea'
import { uid } from '@/lib/format'
import { useDataStore } from '@/stores/dataStore'
import { toast } from '@/stores/toastStore'
import type { CalendarEvent, EventColor } from '@/types'

const colorMap: Record<EventColor, string> = {
  indigo: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200',
  violet: 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-200',
  emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200',
  amber: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-200',
  rose: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200',
  sky: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-200',
}

function startOfWeek(date: Date) {
  const next = new Date(date)
  next.setDate(date.getDate() - date.getDay())
  next.setHours(0, 0, 0, 0)
  return next
}

function dayKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function CalendarPage() {
  const events = useDataStore((state) => state.events)
  const upsertEvent = useDataStore((state) => state.upsertEvent)
  const deleteEvent = useDataStore((state) => state.deleteEvent)
  const [view, setView] = useState('month')
  const [cursor, setCursor] = useState(new Date('2026-12-20'))
  const [editing, setEditing] = useState<CalendarEvent | null>(null)
  const [creating, setCreating] = useState(false)
  const [viewing, setViewing] = useState<CalendarEvent | null>(null)
  const [pendingDelete, setPendingDelete] = useState<string | null>(null)

  const monthDays = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1)
    const start = startOfWeek(first)
    return Array.from({ length: 42 }, (_, index) => {
      const day = new Date(start)
      day.setDate(start.getDate() + index)
      return day
    })
  }, [cursor])

  const weekDays = useMemo(() => {
    const start = startOfWeek(cursor)
    return Array.from({ length: 7 }, (_, index) => {
      const day = new Date(start)
      day.setDate(start.getDate() + index)
      return day
    })
  }, [cursor])

  function eventsOn(day: Date) {
    const key = dayKey(day)
    return events.filter((event) => event.start.slice(0, 10) === key)
  }

  return (
    <div>
      <PageHeader
        title="Calendar"
        description="Plan reviews, onboarding, and team rituals."
        actions={
          <>
            <Button variant="outline" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, cursor.getDate()))}>Previous</Button>
            <Button variant="outline" onClick={() => setCursor(new Date('2026-12-20'))}>Today</Button>
            <Button variant="outline" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, cursor.getDate()))}>Next</Button>
            <Button icon={<Plus className="h-4 w-4" />} onClick={() => setCreating(true)}>Create event</Button>
          </>
        }
      />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-sm font-medium">
          {cursor.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
        </h2>
        <Tabs
          tabs={[
            { id: 'month', label: 'Monthly' },
            { id: 'week', label: 'Weekly' },
            { id: 'day', label: 'Daily' },
          ]}
          value={view}
          onChange={setView}
        />
      </div>

      {view === 'month' ? (
        <Card>
          <div className="grid grid-cols-7 border-b border-border text-center text-xs text-muted">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="px-2 py-2">{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {monthDays.map((day) => (
              <div key={dayKey(day)} className="min-h-24 border-t border-r border-border p-2">
                <p className={`text-xs ${day.getMonth() === cursor.getMonth() ? 'text-text' : 'text-muted'}`}>{day.getDate()}</p>
                <div className="mt-1 space-y-1">
                  {eventsOn(day).map((event) => (
                    <button
                      key={event.id}
                      type="button"
                      className={`block w-full truncate rounded px-1.5 py-0.5 text-left text-[11px] ${colorMap[event.color]}`}
                      onClick={() => setViewing(event)}
                    >
                      {event.title}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      {view === 'week' ? (
        <div className="grid gap-3 md:grid-cols-7">
          {weekDays.map((day) => (
            <Card key={day.toISOString()}>
              <CardBody>
                <p className="text-xs text-muted">{day.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' })}</p>
                <div className="mt-2 space-y-2">
                  {eventsOn(day).map((event) => (
                    <button key={event.id} type="button" className={`w-full rounded-md px-2 py-1 text-left text-xs ${colorMap[event.color]}`} onClick={() => setViewing(event)}>
                      {event.title}
                    </button>
                  ))}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      ) : null}

      {view === 'day' ? (
        <Card>
          <CardBody className="space-y-3">
            <p className="text-sm font-medium">{cursor.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
            {eventsOn(cursor).length === 0 ? <p className="text-sm text-muted">No events scheduled.</p> : null}
            {eventsOn(cursor).map((event) => (
              <button key={event.id} type="button" className={`block w-full rounded-lg px-3 py-2 text-left ${colorMap[event.color]}`} onClick={() => setViewing(event)}>
                <p className="text-sm font-medium">{event.title}</p>
                <p className="text-xs">{event.start.slice(11, 16)} – {event.end.slice(11, 16)}</p>
              </button>
            ))}
          </CardBody>
        </Card>
      ) : null}

      <EventFormModal
        open={creating || Boolean(editing)}
        event={editing}
        onClose={() => {
          setCreating(false)
          setEditing(null)
        }}
        onSave={(event) => {
          upsertEvent(event)
          toast(editing ? 'Event updated' : 'Event created')
          setCreating(false)
          setEditing(null)
        }}
      />

      <Modal
        open={Boolean(viewing)}
        title={viewing?.title ?? 'Event'}
        onClose={() => setViewing(null)}
        footer={
          viewing ? (
            <>
              <Button variant="outline" onClick={() => { setEditing(viewing); setViewing(null) }}>Edit</Button>
              <Button variant="danger" onClick={() => { setPendingDelete(viewing.id); setViewing(null) }}>Delete</Button>
            </>
          ) : null
        }
      >
        {viewing ? (
          <div className="space-y-2 text-sm">
            <p>{viewing.description}</p>
            <p className="text-muted">{viewing.location}</p>
            <p className="text-muted">{viewing.start.replace('T', ' ')} – {viewing.end.slice(11, 16)}</p>
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete event"
        description="This event will be removed from the local calendar."
        onClose={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) deleteEvent(pendingDelete)
          toast('Event deleted')
          setPendingDelete(null)
        }}
      />
    </div>
  )
}

function EventFormModal({
  open,
  event,
  onClose,
  onSave,
}: {
  open: boolean
  event: CalendarEvent | null
  onClose: () => void
  onSave: (event: CalendarEvent) => void
}) {
  const [title, setTitle] = useState(event?.title ?? '')
  const [description, setDescription] = useState(event?.description ?? '')
  const [date, setDate] = useState(event?.start.slice(0, 10) ?? '2026-12-20')
  const [start, setStart] = useState(event?.start.slice(11, 16) ?? '09:00')
  const [end, setEnd] = useState(event?.end.slice(11, 16) ?? '10:00')
  const [location, setLocation] = useState(event?.location ?? '')
  const [color, setColor] = useState<EventColor>(event?.color ?? 'indigo')

  useEffect(() => {
    setTitle(event?.title ?? '')
    setDescription(event?.description ?? '')
    setDate(event?.start.slice(0, 10) ?? '2026-12-20')
    setStart(event?.start.slice(11, 16) ?? '09:00')
    setEnd(event?.end.slice(11, 16) ?? '10:00')
    setLocation(event?.location ?? '')
    setColor(event?.color ?? 'indigo')
  }, [event, open])

  return (
    <Modal
      open={open}
      title={event ? 'Edit event' : 'Create event'}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button
            onClick={() => {
              if (!title.trim()) {
                toast('Event title is required', 'error')
                return
              }
              onSave({
                id: event?.id ?? uid('evt'),
                title,
                description,
                start: `${date}T${start}:00`,
                end: `${date}T${end}:00`,
                color,
                location,
              })
            }}
          >
            Save event
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Textarea label="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <DatePicker label="Date" value={date} onChange={(e) => setDate(e.target.value)} />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Start" type="time" value={start} onChange={(e) => setStart(e.target.value)} />
          <Input label="End" type="time" value={end} onChange={(e) => setEnd(e.target.value)} />
        </div>
        <Input label="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
        <Select
          label="Color"
          value={color}
          onChange={(e) => setColor(e.target.value as EventColor)}
          options={[
            { label: 'Indigo', value: 'indigo' },
            { label: 'Violet', value: 'violet' },
            { label: 'Emerald', value: 'emerald' },
            { label: 'Amber', value: 'amber' },
            { label: 'Rose', value: 'rose' },
            { label: 'Sky', value: 'sky' },
          ]}
        />
      </div>
    </Modal>
  )
}
