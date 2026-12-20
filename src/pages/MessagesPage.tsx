import { Send } from 'lucide-react'
import { useMemo, useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SearchInput } from '@/components/ui/SearchInput'
import { formatTime } from '@/lib/format'
import { cn } from '@/lib/cn'
import { useDataStore } from '@/stores/dataStore'

export function MessagesPage() {
  const conversations = useDataStore((state) => state.conversations)
  const messages = useDataStore((state) => state.messages)
  const sendMessage = useDataStore((state) => state.sendMessage)
  const markRead = useDataStore((state) => state.markConversationRead)
  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState(conversations[0]?.id ?? '')
  const [draft, setDraft] = useState('')
  const [mobileChat, setMobileChat] = useState(false)

  const filtered = conversations.filter((conversation) =>
    `${conversation.name} ${conversation.lastMessage}`.toLowerCase().includes(query.toLowerCase()),
  )
  const active = conversations.find((conversation) => conversation.id === activeId)
  const thread = useMemo(
    () => messages.filter((message) => message.conversationId === activeId),
    [messages, activeId],
  )

  return (
    <div>
      <PageHeader title="Messages" description="Team conversations stored locally in this demo." />
      <Card className="grid min-h-[70svh] overflow-hidden lg:grid-cols-[280px_1fr]">
        <div className={cn('border-r border-border', mobileChat && 'hidden lg:block')}>
          <div className="border-b border-border p-3">
            <SearchInput placeholder="Search conversations" value={query} onChange={(event) => setQuery(event.target.value)} />
          </div>
          <div>
            {filtered.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                className={cn(
                  'flex w-full items-start gap-3 border-b border-border px-4 py-3 text-left hover:bg-surface-2',
                  activeId === conversation.id && 'bg-surface-2',
                )}
                onClick={() => {
                  setActiveId(conversation.id)
                  markRead(conversation.id)
                  setMobileChat(true)
                }}
              >
                <Avatar name={conversation.name} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium">{conversation.name}</span>
                    {conversation.unread > 0 ? (
                      <span className="rounded-full bg-primary px-1.5 text-[10px] text-white">{conversation.unread}</span>
                    ) : null}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-muted">{conversation.lastMessage}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className={cn('flex min-h-[70svh] flex-col', !mobileChat && 'hidden lg:flex')}>
          {active ? (
            <>
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <Button variant="ghost" className="lg:hidden" onClick={() => setMobileChat(false)}>Back</Button>
                <Avatar name={active.name} size="sm" />
                <div>
                  <p className="text-sm font-medium">{active.name}</p>
                  <p className="text-xs text-muted">{active.online ? 'Online' : active.role}</p>
                </div>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {thread.map((message) => (
                  <div key={message.id} className={cn('flex', message.sender === 'me' ? 'justify-end' : 'justify-start')}>
                    <div className={cn('max-w-[80%] rounded-2xl px-3 py-2 text-sm', message.sender === 'me' ? 'bg-primary text-white' : 'bg-surface-2 text-text')}>
                      <p>{message.body}</p>
                      <p className={cn('mt-1 text-[10px]', message.sender === 'me' ? 'text-white/70' : 'text-muted')}>
                        {formatTime(message.createdAt)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <form
                className="flex gap-2 border-t border-border p-3"
                onSubmit={(event) => {
                  event.preventDefault()
                  if (!draft.trim()) return
                  sendMessage(active.id, draft.trim())
                  setDraft('')
                }}
              >
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Write a message"
                  className="h-10 flex-1 rounded-md border border-border bg-surface px-3 text-sm"
                />
                <Button type="submit" icon={<Send className="h-4 w-4" />}>Send</Button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-sm text-muted">Select a conversation</div>
          )}
        </div>
      </Card>
    </div>
  )
}
