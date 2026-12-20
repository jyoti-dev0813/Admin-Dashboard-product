import type {
  ActivityItem,
  CalendarEvent,
  Conversation,
  Customer,
  Invoice,
  Message,
  NotificationItem,
  Order,
  Product,
  TeamMember,
  Transaction,
  User,
} from '@/types'

export const seedUsers: User[] = [
  { id: 'usr_01', name: 'Amelia Hart', email: 'amelia.hart@northwind.co', role: 'admin', status: 'active', phone: '+1 415 555 0142', department: 'Operations', location: 'San Francisco', lastActive: '2026-12-19T18:20:00Z', createdAt: '2025-02-11' },
  { id: 'usr_02', name: 'Noah Patel', email: 'noah.patel@northwind.co', role: 'manager', status: 'active', phone: '+1 212 555 0198', department: 'Sales', location: 'New York', lastActive: '2026-12-19T16:04:00Z', createdAt: '2025-03-04' },
  { id: 'usr_03', name: 'Sofia Alvarez', email: 'sofia.alvarez@northwind.co', role: 'editor', status: 'active', phone: '+1 305 555 0117', department: 'Marketing', location: 'Miami', lastActive: '2026-12-18T21:11:00Z', createdAt: '2025-03-22' },
  { id: 'usr_04', name: 'Liam Chen', email: 'liam.chen@northwind.co', role: 'viewer', status: 'pending', phone: '+1 206 555 0164', department: 'Support', location: 'Seattle', lastActive: '2026-12-12T09:40:00Z', createdAt: '2025-04-18' },
  { id: 'usr_05', name: 'Maya Brooks', email: 'maya.brooks@northwind.co', role: 'manager', status: 'active', phone: '+1 617 555 0133', department: 'Finance', location: 'Boston', lastActive: '2026-12-19T14:55:00Z', createdAt: '2025-05-02' },
  { id: 'usr_06', name: 'Ethan Walker', email: 'ethan.walker@northwind.co', role: 'editor', status: 'inactive', phone: '+1 312 555 0180', department: 'Product', location: 'Chicago', lastActive: '2026-11-28T11:02:00Z', createdAt: '2025-05-19' },
  { id: 'usr_07', name: 'Isla Rahman', email: 'isla.rahman@northwind.co', role: 'admin', status: 'active', phone: '+44 20 7946 0991', department: 'Operations', location: 'London', lastActive: '2026-12-19T19:01:00Z', createdAt: '2025-06-08' },
  { id: 'usr_08', name: 'Jonas Berg', email: 'jonas.berg@northwind.co', role: 'viewer', status: 'suspended', phone: '+46 8 123 456', department: 'Support', location: 'Stockholm', lastActive: '2026-10-14T08:12:00Z', createdAt: '2025-06-27' },
  { id: 'usr_09', name: 'Priya Shah', email: 'priya.shah@northwind.co', role: 'editor', status: 'active', phone: '+91 22 5555 0199', department: 'Marketing', location: 'Mumbai', lastActive: '2026-12-19T12:33:00Z', createdAt: '2025-07-15' },
  { id: 'usr_10', name: 'Lucas Meyer', email: 'lucas.meyer@northwind.co', role: 'manager', status: 'active', phone: '+49 30 123456', department: 'Sales', location: 'Berlin', lastActive: '2026-12-18T17:48:00Z', createdAt: '2025-08-01' },
  { id: 'usr_11', name: 'Chloe Nguyen', email: 'chloe.nguyen@northwind.co', role: 'viewer', status: 'active', phone: '+1 408 555 0121', department: 'Product', location: 'San Jose', lastActive: '2026-12-17T10:20:00Z', createdAt: '2025-08-21' },
  { id: 'usr_12', name: 'Owen Clarke', email: 'owen.clarke@northwind.co', role: 'editor', status: 'pending', phone: '+1 503 555 0176', department: 'Marketing', location: 'Portland', lastActive: '2026-12-10T15:09:00Z', createdAt: '2025-09-03' },
  { id: 'usr_13', name: 'Hana Suzuki', email: 'hana.suzuki@northwind.co', role: 'manager', status: 'active', phone: '+81 3 1234 5678', department: 'Finance', location: 'Tokyo', lastActive: '2026-12-19T07:44:00Z', createdAt: '2025-09-18' },
  { id: 'usr_14', name: 'Mateo Rossi', email: 'mateo.rossi@northwind.co', role: 'viewer', status: 'inactive', phone: '+39 02 1234 567', department: 'Support', location: 'Milan', lastActive: '2026-11-19T13:27:00Z', createdAt: '2025-10-06' },
  { id: 'usr_15', name: 'Ava Thompson', email: 'ava.thompson@northwind.co', role: 'admin', status: 'active', phone: '+1 646 555 0108', department: 'Operations', location: 'New York', lastActive: '2026-12-19T20:12:00Z', createdAt: '2025-10-24' },
  { id: 'usr_16', name: 'Daniel Okonkwo', email: 'daniel.okonkwo@northwind.co', role: 'editor', status: 'active', phone: '+234 1 555 0190', department: 'Product', location: 'Lagos', lastActive: '2026-12-18T19:36:00Z', createdAt: '2025-11-09' },
]

export const seedProducts: Product[] = [
  { id: 'prd_01', name: 'Nimbus Analytics Seat', sku: 'NX-AN-001', category: 'Software', price: 48, stock: 240, status: 'in_stock', description: 'Per-seat analytics workspace with shared dashboards.', sales: 1284, revenue: 61632, imageHue: 242, createdAt: '2025-01-12' },
  { id: 'prd_02', name: 'Orbit CRM License', sku: 'NX-CRM-014', category: 'Software', price: 79, stock: 86, status: 'in_stock', description: 'Pipeline, contacts, and deal automation license.', sales: 942, revenue: 74418, imageHue: 268, createdAt: '2025-01-20' },
  { id: 'prd_03', name: 'Helio Support Desk', sku: 'NX-SD-008', category: 'Software', price: 36, stock: 18, status: 'low_stock', description: 'Shared inbox and SLA tracking for support teams.', sales: 711, revenue: 25596, imageHue: 198, createdAt: '2025-02-02' },
  { id: 'prd_04', name: 'Atlas Identity Pack', sku: 'NX-ID-021', category: 'Security', price: 120, stock: 54, status: 'in_stock', description: 'SSO, SCIM, and audit logging for enterprise teams.', sales: 388, revenue: 46560, imageHue: 220, createdAt: '2025-02-18' },
  { id: 'prd_05', name: 'Lumen Email Studio', sku: 'NX-EM-004', category: 'Marketing', price: 29, stock: 0, status: 'out_of_stock', description: 'Campaign builder with audience segmentation.', sales: 1502, revenue: 43558, imageHue: 32, createdAt: '2025-03-01' },
  { id: 'prd_06', name: 'Forge API Gateway', sku: 'NX-API-033', category: 'Infrastructure', price: 160, stock: 41, status: 'in_stock', description: 'Rate limiting, keys, and usage analytics for APIs.', sales: 266, revenue: 42560, imageHue: 160, createdAt: '2025-03-14' },
  { id: 'prd_07', name: 'Pulse Mobile Kit', sku: 'NX-MB-011', category: 'Design', price: 64, stock: 12, status: 'low_stock', description: 'Production UI kit for iOS and Android apps.', sales: 534, revenue: 34176, imageHue: 330, createdAt: '2025-03-28' },
  { id: 'prd_08', name: 'Cedar Data Warehouse', sku: 'NX-DW-019', category: 'Infrastructure', price: 210, stock: 27, status: 'in_stock', description: 'Managed warehouse with scheduled transforms.', sales: 149, revenue: 31290, imageHue: 145, createdAt: '2025-04-09' },
  { id: 'prd_09', name: 'Violet Design System', sku: 'NX-DS-002', category: 'Design', price: 89, stock: 73, status: 'in_stock', description: 'Tokenized component library for product teams.', sales: 620, revenue: 55180, imageHue: 280, createdAt: '2025-04-22' },
  { id: 'prd_10', name: 'Harbor Billing Suite', sku: 'NX-BL-027', category: 'Finance', price: 99, stock: 35, status: 'in_stock', description: 'Subscriptions, invoices, and revenue recognition.', sales: 477, revenue: 47223, imageHue: 210, createdAt: '2025-05-06' },
  { id: 'prd_11', name: 'Kite Form Builder', sku: 'NX-FM-016', category: 'Software', price: 24, stock: 9, status: 'low_stock', description: 'No-code forms with validation and webhooks.', sales: 889, revenue: 21336, imageHue: 48, createdAt: '2025-05-19' },
  { id: 'prd_12', name: 'Summit Observability', sku: 'NX-OB-030', category: 'Infrastructure', price: 140, stock: 0, status: 'out_of_stock', description: 'Traces, logs, and alerting for production services.', sales: 198, revenue: 27720, imageHue: 12, createdAt: '2025-06-03' },
]

export const seedCustomers: Customer[] = [
  { id: 'cus_01', name: 'Northstar Labs', email: 'billing@northstarlabs.com', phone: '+1 415 555 0101', company: 'Northstar Labs', status: 'active', location: 'San Francisco, US', lifetimeValue: 28440, ordersCount: 18, lastOrderAt: '2026-12-18', createdAt: '2025-01-14', notes: 'Enterprise annual contract. Prefers invoice billing.' },
  { id: 'cus_02', name: 'Helios Retail', email: 'ops@heliosretail.com', phone: '+1 646 555 0144', company: 'Helios Retail', status: 'active', location: 'New York, US', lifetimeValue: 19220, ordersCount: 12, lastOrderAt: '2026-12-16', createdAt: '2025-02-03', notes: 'Growing multi-store rollout.' },
  { id: 'cus_03', name: 'Bluepeak Health', email: 'finance@bluepeakhealth.com', phone: '+1 617 555 0172', company: 'Bluepeak Health', status: 'active', location: 'Boston, US', lifetimeValue: 33110, ordersCount: 21, lastOrderAt: '2026-12-19', createdAt: '2025-02-20', notes: 'Requires SOC2 documentation each quarter.' },
  { id: 'cus_04', name: 'Kite & Co', email: 'hello@kiteandco.com', phone: '+44 20 7946 0108', company: 'Kite & Co', status: 'pending', location: 'London, UK', lifetimeValue: 4280, ordersCount: 3, lastOrderAt: '2026-11-28', createdAt: '2025-04-11', notes: 'Trial converting this month.' },
  { id: 'cus_05', name: 'Aurora Mobility', email: 'accounts@auroramobility.de', phone: '+49 30 555019', company: 'Aurora Mobility', status: 'active', location: 'Berlin, DE', lifetimeValue: 16750, ordersCount: 9, lastOrderAt: '2026-12-12', createdAt: '2025-05-08', notes: 'EU VAT invoices required.' },
  { id: 'cus_06', name: 'Saffron Studio', email: 'studio@saffron.design', phone: '+91 22 5555 0110', company: 'Saffron Studio', status: 'inactive', location: 'Mumbai, IN', lifetimeValue: 3120, ordersCount: 4, lastOrderAt: '2026-09-02', createdAt: '2025-06-17', notes: 'Paused after seasonal campaign.' },
  { id: 'cus_07', name: 'Pioneer Freight', email: 'ap@pioneerfreight.com', phone: '+1 312 555 0188', company: 'Pioneer Freight', status: 'active', location: 'Chicago, US', lifetimeValue: 22140, ordersCount: 14, lastOrderAt: '2026-12-15', createdAt: '2025-07-01', notes: 'Net 30 terms.' },
  { id: 'cus_08', name: 'Lumen Education', email: 'admin@lumenedu.org', phone: '+1 206 555 0139', company: 'Lumen Education', status: 'active', location: 'Seattle, US', lifetimeValue: 9840, ordersCount: 7, lastOrderAt: '2026-12-10', createdAt: '2025-07-22', notes: 'Education discount applied.' },
  { id: 'cus_09', name: 'Cobalt Finance', email: 'ops@cobaltfinance.com', phone: '+1 212 555 0166', company: 'Cobalt Finance', status: 'suspended', location: 'New York, US', lifetimeValue: 7400, ordersCount: 5, lastOrderAt: '2026-10-19', createdAt: '2025-08-14', notes: 'Payment dispute under review.' },
  { id: 'cus_10', name: 'Mira Collective', email: 'mira@miracollective.jp', phone: '+81 3 5555 0122', company: 'Mira Collective', status: 'active', location: 'Tokyo, JP', lifetimeValue: 12680, ordersCount: 8, lastOrderAt: '2026-12-17', createdAt: '2025-09-05', notes: 'Prefers Japanese invoice copies.' },
  { id: 'cus_11', name: 'Fieldnote Media', email: 'hello@fieldnote.media', phone: '+1 503 555 0155', company: 'Fieldnote Media', status: 'active', location: 'Portland, US', lifetimeValue: 6540, ordersCount: 6, lastOrderAt: '2026-12-08', createdAt: '2025-10-01', notes: 'Agency partner.' },
  { id: 'cus_12', name: 'Redwood Logistics', email: 'billing@redwoodlogistics.com', phone: '+1 408 555 0194', company: 'Redwood Logistics', status: 'active', location: 'San Jose, US', lifetimeValue: 24890, ordersCount: 16, lastOrderAt: '2026-12-18', createdAt: '2025-10-28', notes: 'High volume shipping notifications.' },
]

function order(
  id: string,
  customer: Customer,
  status: Order['status'],
  paymentStatus: Order['paymentStatus'],
  items: Order['items'],
  createdAt: string,
): Order {
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0)
  const tax = Math.round(subtotal * 0.08)
  const shipping = subtotal > 200 ? 0 : 18
  return {
    id,
    customerId: customer.id,
    customerName: customer.name,
    customerEmail: customer.email,
    status,
    paymentStatus,
    items,
    subtotal,
    tax,
    shipping,
    total: subtotal + tax + shipping,
    createdAt,
    shippingAddress: customer.location,
    timeline: [
      { label: 'Order placed', at: createdAt, done: true },
      { label: 'Payment confirmed', at: createdAt, done: paymentStatus === 'paid' },
      { label: 'Packed', at: createdAt, done: ['processing', 'shipped', 'delivered'].includes(status) },
      { label: 'Shipped', at: createdAt, done: ['shipped', 'delivered'].includes(status) },
      { label: 'Delivered', at: createdAt, done: status === 'delivered' },
    ],
  }
}

const c = Object.fromEntries(seedCustomers.map((item) => [item.id, item])) as Record<string, Customer>

export const seedOrders: Order[] = [
  order('ORD-1048', c.cus_03, 'delivered', 'paid', [{ productId: 'prd_02', name: 'Orbit CRM License', quantity: 12, price: 79 }], '2026-12-19'),
  order('ORD-1047', c.cus_01, 'shipped', 'paid', [{ productId: 'prd_01', name: 'Nimbus Analytics Seat', quantity: 20, price: 48 }], '2026-12-18'),
  order('ORD-1046', c.cus_12, 'processing', 'paid', [{ productId: 'prd_10', name: 'Harbor Billing Suite', quantity: 4, price: 99 }], '2026-12-18'),
  order('ORD-1045', c.cus_02, 'pending', 'unpaid', [{ productId: 'prd_09', name: 'Violet Design System', quantity: 3, price: 89 }], '2026-12-17'),
  order('ORD-1044', c.cus_07, 'delivered', 'paid', [{ productId: 'prd_06', name: 'Forge API Gateway', quantity: 2, price: 160 }], '2026-12-16'),
  order('ORD-1043', c.cus_05, 'shipped', 'paid', [{ productId: 'prd_04', name: 'Atlas Identity Pack', quantity: 5, price: 120 }], '2026-12-15'),
  order('ORD-1042', c.cus_10, 'processing', 'paid', [{ productId: 'prd_07', name: 'Pulse Mobile Kit', quantity: 6, price: 64 }], '2026-12-14'),
  order('ORD-1041', c.cus_08, 'cancelled', 'refunded', [{ productId: 'prd_11', name: 'Kite Form Builder', quantity: 8, price: 24 }], '2026-12-13'),
  order('ORD-1040', c.cus_11, 'delivered', 'paid', [{ productId: 'prd_03', name: 'Helio Support Desk', quantity: 10, price: 36 }], '2026-12-12'),
  order('ORD-1039', c.cus_04, 'pending', 'unpaid', [{ productId: 'prd_01', name: 'Nimbus Analytics Seat', quantity: 4, price: 48 }], '2026-12-11'),
  order('ORD-1038', c.cus_03, 'delivered', 'paid', [{ productId: 'prd_08', name: 'Cedar Data Warehouse', quantity: 1, price: 210 }], '2026-12-10'),
  order('ORD-1037', c.cus_01, 'shipped', 'paid', [{ productId: 'prd_02', name: 'Orbit CRM License', quantity: 8, price: 79 }], '2026-12-09'),
  order('ORD-1036', c.cus_09, 'cancelled', 'failed', [{ productId: 'prd_10', name: 'Harbor Billing Suite', quantity: 2, price: 99 }], '2026-12-08'),
  order('ORD-1035', c.cus_12, 'delivered', 'paid', [{ productId: 'prd_06', name: 'Forge API Gateway', quantity: 3, price: 160 }], '2026-12-07'),
  order('ORD-1034', c.cus_02, 'delivered', 'paid', [{ productId: 'prd_09', name: 'Violet Design System', quantity: 5, price: 89 }], '2026-12-06'),
  order('ORD-1033', c.cus_07, 'processing', 'paid', [{ productId: 'prd_04', name: 'Atlas Identity Pack', quantity: 2, price: 120 }], '2026-12-05'),
]

export const seedInvoices: Invoice[] = [
  { id: 'inv_01', number: 'INV-2048', customerId: 'cus_03', customerName: 'Bluepeak Health', customerEmail: 'finance@bluepeakhealth.com', customerAddress: '88 Harbor Ave, Boston, MA', status: 'paid', paymentStatus: 'paid', issueDate: '2026-12-01', dueDate: '2026-12-15', items: [{ id: 'ln1', description: 'Orbit CRM License × 12', quantity: 12, rate: 79 }], taxRate: 8, discount: 0, notes: 'Thank you for your continued partnership.' },
  { id: 'inv_02', number: 'INV-2047', customerId: 'cus_01', customerName: 'Northstar Labs', customerEmail: 'billing@northstarlabs.com', customerAddress: '410 Market Street, San Francisco, CA', status: 'sent', paymentStatus: 'unpaid', issueDate: '2026-12-04', dueDate: '2026-12-18', items: [{ id: 'ln1', description: 'Nimbus Analytics Seat × 20', quantity: 20, rate: 48 }], taxRate: 8, discount: 50, notes: 'Net 14.' },
  { id: 'inv_03', number: 'INV-2046', customerId: 'cus_12', customerName: 'Redwood Logistics', customerEmail: 'billing@redwoodlogistics.com', customerAddress: '19 Innovation Way, San Jose, CA', status: 'overdue', paymentStatus: 'unpaid', issueDate: '2026-11-12', dueDate: '2026-11-26', items: [{ id: 'ln1', description: 'Forge API Gateway × 3', quantity: 3, rate: 160 }], taxRate: 8, discount: 0, notes: 'Please remit at your earliest convenience.' },
  { id: 'inv_04', number: 'INV-2045', customerId: 'cus_05', customerName: 'Aurora Mobility', customerEmail: 'accounts@auroramobility.de', customerAddress: 'Invalidenstrasse 12, Berlin', status: 'paid', paymentStatus: 'paid', issueDate: '2026-11-20', dueDate: '2026-12-04', items: [{ id: 'ln1', description: 'Atlas Identity Pack × 5', quantity: 5, rate: 120 }], taxRate: 19, discount: 0, notes: 'VAT included as applicable.' },
  { id: 'inv_05', number: 'INV-2044', customerId: 'cus_07', customerName: 'Pioneer Freight', customerEmail: 'ap@pioneerfreight.com', customerAddress: '700 Wacker Drive, Chicago, IL', status: 'draft', paymentStatus: 'unpaid', issueDate: '2026-12-16', dueDate: '2027-01-15', items: [{ id: 'ln1', description: 'Harbor Billing Suite × 4', quantity: 4, rate: 99 }, { id: 'ln2', description: 'Onboarding workshop', quantity: 1, rate: 800 }], taxRate: 8, discount: 100, notes: 'Draft for finance review.' },
  { id: 'inv_06', number: 'INV-2043', customerId: 'cus_10', customerName: 'Mira Collective', customerEmail: 'mira@miracollective.jp', customerAddress: '2-4-1 Shibakoen, Tokyo', status: 'sent', paymentStatus: 'unpaid', issueDate: '2026-12-10', dueDate: '2026-12-24', items: [{ id: 'ln1', description: 'Pulse Mobile Kit × 6', quantity: 6, rate: 64 }], taxRate: 10, discount: 0, notes: '' },
  { id: 'inv_07', number: 'INV-2042', customerId: 'cus_02', customerName: 'Helios Retail', customerEmail: 'ops@heliosretail.com', customerAddress: '200 Park Avenue, New York, NY', status: 'paid', paymentStatus: 'paid', issueDate: '2026-11-28', dueDate: '2026-12-12', items: [{ id: 'ln1', description: 'Violet Design System × 5', quantity: 5, rate: 89 }], taxRate: 8, discount: 25, notes: '' },
  { id: 'inv_08', number: 'INV-2041', customerId: 'cus_08', customerName: 'Lumen Education', customerEmail: 'admin@lumenedu.org', customerAddress: '500 University Way, Seattle, WA', status: 'cancelled', paymentStatus: 'refunded', issueDate: '2026-11-08', dueDate: '2026-11-22', items: [{ id: 'ln1', description: 'Kite Form Builder × 8', quantity: 8, rate: 24 }], taxRate: 8, discount: 0, notes: 'Cancelled at customer request.' },
]

export const seedEvents: CalendarEvent[] = [
  { id: 'evt_01', title: 'Q4 revenue review', description: 'Walk through December pipeline and renewals.', start: '2026-12-21T10:00:00', end: '2026-12-21T11:00:00', color: 'indigo', location: 'Board room' },
  { id: 'evt_02', title: 'Design critique', description: 'Review invoice preview and empty states.', start: '2026-12-21T14:00:00', end: '2026-12-21T15:00:00', color: 'violet', location: 'Studio' },
  { id: 'evt_03', title: 'Customer onboarding: Helios', description: 'Kickoff with Helios Retail operations.', start: '2026-12-22T09:30:00', end: '2026-12-22T10:30:00', color: 'emerald', location: 'Zoom' },
  { id: 'evt_04', title: 'Security office hours', description: 'SSO and audit log questions.', start: '2026-12-23T16:00:00', end: '2026-12-23T16:45:00', color: 'sky', location: 'Meet' },
  { id: 'evt_05', title: 'Invoice follow-up', description: 'Redwood Logistics overdue invoice.', start: '2026-12-22T13:00:00', end: '2026-12-22T13:30:00', color: 'amber', location: 'Phone' },
  { id: 'evt_06', title: 'Product launch sync', description: 'Summit Observability restock plan.', start: '2026-12-24T11:00:00', end: '2026-12-24T12:00:00', color: 'rose', location: 'War room' },
  { id: 'evt_07', title: 'Team standup', description: 'Daily operating rhythm.', start: '2026-12-20T09:00:00', end: '2026-12-20T09:20:00', color: 'indigo', location: 'HQ' },
  { id: 'evt_08', title: 'Partner demo', description: 'Agency walkthrough of Nexora Admin.', start: '2026-12-26T15:00:00', end: '2026-12-26T16:00:00', color: 'violet', location: 'Zoom' },
]

export const seedConversations: Conversation[] = [
  { id: 'con_01', name: 'Amelia Hart', role: 'Operations', lastMessage: 'Dashboard numbers look good for the board pack.', lastAt: '2026-12-19T18:22:00Z', unread: 2, online: true },
  { id: 'con_02', name: 'Noah Patel', role: 'Sales', lastMessage: 'Helios wants a revised quote by Monday.', lastAt: '2026-12-19T16:10:00Z', unread: 0, online: true },
  { id: 'con_03', name: 'Maya Brooks', role: 'Finance', lastMessage: 'INV-2046 is still overdue.', lastAt: '2026-12-19T14:40:00Z', unread: 1, online: false },
  { id: 'con_04', name: 'Isla Rahman', role: 'Operations', lastMessage: 'London team is ready for the SSO rollout.', lastAt: '2026-12-18T19:05:00Z', unread: 0, online: false },
  { id: 'con_05', name: 'Priya Shah', role: 'Marketing', lastMessage: 'Can we feature the new analytics cards?', lastAt: '2026-12-18T12:18:00Z', unread: 0, online: true },
  { id: 'con_06', name: 'Hana Suzuki', role: 'Finance', lastMessage: 'Tokyo invoices need the local tax line.', lastAt: '2026-12-17T08:02:00Z', unread: 3, online: false },
]

export const seedMessages: Message[] = [
  { id: 'msg_01', conversationId: 'con_01', sender: 'them', body: 'Morning. Can you confirm the December revenue figure before the board pack goes out?', createdAt: '2026-12-19T17:50:00Z' },
  { id: 'msg_02', conversationId: 'con_01', sender: 'me', body: 'Yes. We closed at $184.2k with 12.4% growth versus November.', createdAt: '2026-12-19T18:04:00Z' },
  { id: 'msg_03', conversationId: 'con_01', sender: 'them', body: 'Dashboard numbers look good for the board pack.', createdAt: '2026-12-19T18:22:00Z' },
  { id: 'msg_04', conversationId: 'con_02', sender: 'them', body: 'Helios wants a revised quote by Monday.', createdAt: '2026-12-19T16:10:00Z' },
  { id: 'msg_05', conversationId: 'con_02', sender: 'me', body: 'I will send the updated seat count this afternoon.', createdAt: '2026-12-19T16:18:00Z' },
  { id: 'msg_06', conversationId: 'con_03', sender: 'them', body: 'INV-2046 is still overdue.', createdAt: '2026-12-19T14:40:00Z' },
  { id: 'msg_07', conversationId: 'con_04', sender: 'them', body: 'London team is ready for the SSO rollout.', createdAt: '2026-12-18T19:05:00Z' },
  { id: 'msg_08', conversationId: 'con_05', sender: 'them', body: 'Can we feature the new analytics cards?', createdAt: '2026-12-18T12:18:00Z' },
  { id: 'msg_09', conversationId: 'con_06', sender: 'them', body: 'Tokyo invoices need the local tax line.', createdAt: '2026-12-17T08:02:00Z' },
  { id: 'msg_10', conversationId: 'con_06', sender: 'me', body: 'I will add a 10% consumption tax line on Mira invoices.', createdAt: '2026-12-17T08:20:00Z' },
]

export const seedNotifications: NotificationItem[] = [
  { id: 'ntf_01', title: 'New order ORD-1048', body: 'Bluepeak Health purchased 12 CRM licenses.', createdAt: '2026-12-19T18:40:00Z', read: false, type: 'order' },
  { id: 'ntf_02', title: 'Invoice overdue', body: 'INV-2046 for Redwood Logistics is past due.', createdAt: '2026-12-19T12:10:00Z', read: false, type: 'billing' },
  { id: 'ntf_03', title: 'User invited', body: 'Owen Clarke was invited to Marketing.', createdAt: '2026-12-18T09:22:00Z', read: true, type: 'user' },
  { id: 'ntf_04', title: 'Stock alert', body: 'Lumen Email Studio is out of stock.', createdAt: '2026-12-18T08:01:00Z', read: false, type: 'system' },
  { id: 'ntf_05', title: 'Payout scheduled', body: 'December payout is queued for Friday.', createdAt: '2026-12-17T16:44:00Z', read: true, type: 'billing' },
]

export const seedActivities: ActivityItem[] = [
  { id: 'act_01', actor: 'Amelia Hart', action: 'approved', target: 'Q4 revenue report', at: '2026-12-19T18:30:00Z' },
  { id: 'act_02', actor: 'Noah Patel', action: 'created', target: 'quote for Helios Retail', at: '2026-12-19T16:12:00Z' },
  { id: 'act_03', actor: 'Maya Brooks', action: 'flagged', target: 'INV-2046 as overdue', at: '2026-12-19T14:41:00Z' },
  { id: 'act_04', actor: 'Isla Rahman', action: 'updated', target: 'SSO rollout checklist', at: '2026-12-18T19:08:00Z' },
  { id: 'act_05', actor: 'Priya Shah', action: 'published', target: 'December campaign recap', at: '2026-12-18T12:20:00Z' },
  { id: 'act_06', actor: 'Ava Thompson', action: 'invited', target: 'Owen Clarke', at: '2026-12-18T09:22:00Z' },
]

export const seedTransactions: Transaction[] = [
  { id: 'TX-9021', customer: 'Bluepeak Health', amount: 1023.84, status: 'paid', method: 'Wire', date: '2026-12-19' },
  { id: 'TX-9020', customer: 'Northstar Labs', amount: 1036.8, status: 'paid', method: 'Card', date: '2026-12-18' },
  { id: 'TX-9019', customer: 'Redwood Logistics', amount: 427.68, status: 'paid', method: 'ACH', date: '2026-12-18' },
  { id: 'TX-9018', customer: 'Helios Retail', amount: 288.36, status: 'unpaid', method: 'Invoice', date: '2026-12-17' },
  { id: 'TX-9017', customer: 'Pioneer Freight', amount: 345.6, status: 'paid', method: 'Card', date: '2026-12-16' },
  { id: 'TX-9016', customer: 'Aurora Mobility', amount: 648, status: 'paid', method: 'Wire', date: '2026-12-15' },
  { id: 'TX-9015', customer: 'Lumen Education', amount: 207.36, status: 'refunded', method: 'Card', date: '2026-12-13' },
]

export const seedTeam: TeamMember[] = [
  { id: 'tm_01', name: 'Ava Thompson', email: 'zara.a@example.net', role: 'admin', status: 'active' },
  { id: 'tm_02', name: 'Amelia Hart', email: 'amelia.hart@northwind.co', role: 'admin', status: 'active' },
  { id: 'tm_03', name: 'Noah Patel', email: 'noah.patel@northwind.co', role: 'manager', status: 'active' },
  { id: 'tm_04', name: 'Sofia Alvarez', email: 'sofia.alvarez@northwind.co', role: 'editor', status: 'active' },
  { id: 'tm_05', name: 'Liam Chen', email: 'liam.chen@northwind.co', role: 'viewer', status: 'pending' },
]

export const revenueSeries = [
  { month: 'Jan', revenue: 82000, users: 1240, orders: 312, previous: 74000 },
  { month: 'Feb', revenue: 91000, users: 1388, orders: 340, previous: 76800 },
  { month: 'Mar', revenue: 104000, users: 1510, orders: 388, previous: 80200 },
  { month: 'Apr', revenue: 98000, users: 1624, orders: 361, previous: 84600 },
  { month: 'May', revenue: 121000, users: 1788, orders: 422, previous: 88900 },
  { month: 'Jun', revenue: 133000, users: 1940, orders: 468, previous: 93100 },
  { month: 'Jul', revenue: 128000, users: 2088, orders: 451, previous: 97400 },
  { month: 'Aug', revenue: 146000, users: 2260, orders: 502, previous: 101200 },
  { month: 'Sep', revenue: 158000, users: 2412, orders: 538, previous: 108400 },
  { month: 'Oct', revenue: 151000, users: 2550, orders: 519, previous: 114800 },
  { month: 'Nov', revenue: 164000, users: 2718, orders: 566, previous: 121600 },
  { month: 'Dec', revenue: 184200, users: 2940, orders: 612, previous: 129400 },
]

export const trafficSources = [
  { name: 'Organic', value: 38 },
  { name: 'Direct', value: 24 },
  { name: 'Referral', value: 16 },
  { name: 'Paid', value: 14 },
  { name: 'Social', value: 8 },
]

export const geoDistribution = [
  { region: 'United States', value: 42, revenue: 77400 },
  { region: 'United Kingdom', value: 14, revenue: 25800 },
  { region: 'Germany', value: 11, revenue: 20200 },
  { region: 'India', value: 9, revenue: 16600 },
  { region: 'Japan', value: 8, revenue: 14700 },
  { region: 'Other', value: 16, revenue: 29500 },
]

export const retentionSeries = [
  { month: 'Jul', retention: 86 },
  { month: 'Aug', retention: 87 },
  { month: 'Sep', retention: 85 },
  { month: 'Oct', retention: 88 },
  { month: 'Nov', retention: 90 },
  { month: 'Dec', retention: 91 },
]

export const conversionSeries = [
  { month: 'Jul', rate: 3.1 },
  { month: 'Aug', rate: 3.4 },
  { month: 'Sep', rate: 3.6 },
  { month: 'Oct', rate: 3.5 },
  { month: 'Nov', rate: 3.9 },
  { month: 'Dec', rate: 4.2 },
]

export const acquisitionSeries = [
  { month: 'Jul', organic: 420, paid: 180, referral: 96 },
  { month: 'Aug', organic: 460, paid: 210, referral: 104 },
  { month: 'Sep', organic: 510, paid: 198, referral: 122 },
  { month: 'Oct', organic: 488, paid: 230, referral: 118 },
  { month: 'Nov', organic: 540, paid: 246, referral: 136 },
  { month: 'Dec', organic: 602, paid: 268, referral: 154 },
]

export const yearlyPerformance = [
  { year: '2023', revenue: 980000, customers: 820 },
  { year: '2024', revenue: 1420000, customers: 1240 },
  { year: '2025', revenue: 1860000, customers: 1710 },
  { year: '2026', revenue: 1560200, customers: 2140 },
]
