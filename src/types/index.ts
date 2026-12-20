export type ThemeMode = 'light' | 'dark' | 'system'
export type Status = 'active' | 'inactive' | 'pending' | 'suspended'
export type Role = 'admin' | 'manager' | 'editor' | 'viewer'
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
export type PaymentStatus = 'paid' | 'unpaid' | 'refunded' | 'failed'
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock'
export type EventColor = 'indigo' | 'violet' | 'emerald' | 'amber' | 'rose' | 'sky'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  status: Status
  phone: string
  department: string
  location: string
  lastActive: string
  createdAt: string
}

export interface Product {
  id: string
  name: string
  sku: string
  category: string
  price: number
  stock: number
  status: StockStatus
  description: string
  sales: number
  revenue: number
  imageHue: number
  createdAt: string
}

export interface OrderItem {
  productId: string
  name: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  customerId: string
  customerName: string
  customerEmail: string
  status: OrderStatus
  paymentStatus: PaymentStatus
  items: OrderItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
  createdAt: string
  shippingAddress: string
  timeline: { label: string; at: string; done: boolean }[]
}

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  company: string
  status: Status
  location: string
  lifetimeValue: number
  ordersCount: number
  lastOrderAt: string
  createdAt: string
  notes: string
}

export interface InvoiceLine {
  id: string
  description: string
  quantity: number
  rate: number
}

export interface Invoice {
  id: string
  number: string
  customerId: string
  customerName: string
  customerEmail: string
  customerAddress: string
  status: InvoiceStatus
  paymentStatus: PaymentStatus
  issueDate: string
  dueDate: string
  items: InvoiceLine[]
  taxRate: number
  discount: number
  notes: string
}

export interface CalendarEvent {
  id: string
  title: string
  description: string
  start: string
  end: string
  color: EventColor
  location: string
}

export interface Message {
  id: string
  conversationId: string
  sender: 'me' | 'them'
  body: string
  createdAt: string
}

export interface Conversation {
  id: string
  name: string
  role: string
  lastMessage: string
  lastAt: string
  unread: number
  online: boolean
}

export interface NotificationItem {
  id: string
  title: string
  body: string
  createdAt: string
  read: boolean
  type: 'order' | 'user' | 'system' | 'billing'
}

export interface ActivityItem {
  id: string
  actor: string
  action: string
  target: string
  at: string
}

export interface Transaction {
  id: string
  customer: string
  amount: number
  status: PaymentStatus
  method: string
  date: string
}

export interface TeamMember {
  id: string
  name: string
  email: string
  role: Role
  status: Status
}

export interface ToastItem {
  id: string
  title: string
  description?: string
  tone: 'success' | 'error' | 'info' | 'warning'
}
