import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  seedConversations,
  seedCustomers,
  seedEvents,
  seedInvoices,
  seedMessages,
  seedNotifications,
  seedOrders,
  seedProducts,
  seedTeam,
  seedUsers,
} from '@/data/mock'
import { uid } from '@/lib/format'
import type {
  CalendarEvent,
  Conversation,
  Customer,
  Invoice,
  Message,
  NotificationItem,
  Order,
  Product,
  TeamMember,
  User,
} from '@/types'

interface DataState {
  users: User[]
  products: Product[]
  orders: Order[]
  customers: Customer[]
  invoices: Invoice[]
  events: CalendarEvent[]
  conversations: Conversation[]
  messages: Message[]
  notifications: NotificationItem[]
  team: TeamMember[]
  upsertUser: (user: User) => void
  deleteUsers: (ids: string[]) => void
  upsertProduct: (product: Product) => void
  deleteProducts: (ids: string[]) => void
  upsertOrder: (order: Order) => void
  upsertCustomer: (customer: Customer) => void
  deleteCustomers: (ids: string[]) => void
  upsertInvoice: (invoice: Invoice) => void
  deleteInvoices: (ids: string[]) => void
  upsertEvent: (event: CalendarEvent) => void
  deleteEvent: (id: string) => void
  sendMessage: (conversationId: string, body: string) => void
  markConversationRead: (id: string) => void
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: () => void
  upsertTeamMember: (member: TeamMember) => void
  deleteTeamMember: (id: string) => void
  resetDemoData: () => void
}

const seed = {
  users: seedUsers,
  products: seedProducts,
  orders: seedOrders,
  customers: seedCustomers,
  invoices: seedInvoices,
  events: seedEvents,
  conversations: seedConversations,
  messages: seedMessages,
  notifications: seedNotifications,
  team: seedTeam,
}

function upsertById<T extends { id: string }>(list: T[], item: T) {
  const index = list.findIndex((entry) => entry.id === item.id)
  if (index === -1) return [item, ...list]
  const next = [...list]
  next[index] = item
  return next
}

export const useDataStore = create<DataState>()(
  persist(
    (set) => ({
      ...seed,
      upsertUser: (user) => set((state) => ({ users: upsertById(state.users, user) })),
      deleteUsers: (ids) => set((state) => ({ users: state.users.filter((user) => !ids.includes(user.id)) })),
      upsertProduct: (product) =>
        set((state) => ({ products: upsertById(state.products, product) })),
      deleteProducts: (ids) =>
        set((state) => ({ products: state.products.filter((product) => !ids.includes(product.id)) })),
      upsertOrder: (order) => set((state) => ({ orders: upsertById(state.orders, order) })),
      upsertCustomer: (customer) =>
        set((state) => ({ customers: upsertById(state.customers, customer) })),
      deleteCustomers: (ids) =>
        set((state) => ({
          customers: state.customers.filter((customer) => !ids.includes(customer.id)),
        })),
      upsertInvoice: (invoice) =>
        set((state) => ({ invoices: upsertById(state.invoices, invoice) })),
      deleteInvoices: (ids) =>
        set((state) => ({ invoices: state.invoices.filter((invoice) => !ids.includes(invoice.id)) })),
      upsertEvent: (event) => set((state) => ({ events: upsertById(state.events, event) })),
      deleteEvent: (id) => set((state) => ({ events: state.events.filter((event) => event.id !== id) })),
      sendMessage: (conversationId, body) =>
        set((state) => {
          const message: Message = {
            id: uid('msg'),
            conversationId,
            sender: 'me',
            body,
            createdAt: new Date().toISOString(),
          }
          return {
            messages: [...state.messages, message],
            conversations: state.conversations.map((conversation) =>
              conversation.id === conversationId
                ? { ...conversation, lastMessage: body, lastAt: message.createdAt, unread: 0 }
                : conversation,
            ),
          }
        }),
      markConversationRead: (id) =>
        set((state) => ({
          conversations: state.conversations.map((conversation) =>
            conversation.id === id ? { ...conversation, unread: 0 } : conversation,
          ),
        })),
      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((item) =>
            item.id === id ? { ...item, read: true } : item,
          ),
        })),
      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((item) => ({ ...item, read: true })),
        })),
      upsertTeamMember: (member) =>
        set((state) => ({ team: upsertById(state.team, member) })),
      deleteTeamMember: (id) =>
        set((state) => ({ team: state.team.filter((member) => member.id !== id) })),
      resetDemoData: () => set({ ...seed }),
    }),
    { name: 'nexora-data' },
  ),
)

export function invoiceTotals(invoice: Invoice) {
  const subtotal = invoice.items.reduce((sum, item) => sum + item.quantity * item.rate, 0)
  const discount = invoice.discount
  const taxable = Math.max(subtotal - discount, 0)
  const tax = Math.round(taxable * (invoice.taxRate / 100) * 100) / 100
  return { subtotal, discount, tax, total: taxable + tax }
}
