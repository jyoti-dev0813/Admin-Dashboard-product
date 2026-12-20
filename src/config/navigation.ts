import {
  BarChart3,
  CalendarDays,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Package,
  Receipt,
  Settings,
  ShoppingCart,
  Users,
  UserRound,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const navigation: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
      { label: 'Analytics', to: '/analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'Commerce',
    items: [
      { label: 'Users', to: '/users', icon: Users },
      { label: 'Products', to: '/products', icon: Package },
      { label: 'Orders', to: '/orders', icon: ShoppingCart },
      { label: 'Customers', to: '/customers', icon: UserRound },
      { label: 'Invoices', to: '/invoices', icon: Receipt },
    ],
  },
  {
    label: 'Workspace',
    items: [
      { label: 'Reports', to: '/reports', icon: FileText },
      { label: 'Calendar', to: '/calendar', icon: CalendarDays },
      { label: 'Messages', to: '/messages', icon: MessageSquare },
      { label: 'Settings', to: '/settings', icon: Settings },
    ],
  },
]

export const routeTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/analytics': 'Analytics',
  '/users': 'Users',
  '/products': 'Products',
  '/orders': 'Orders',
  '/customers': 'Customers',
  '/invoices': 'Invoices',
  '/reports': 'Reports',
  '/calendar': 'Calendar',
  '/messages': 'Messages',
  '/settings': 'Settings',
}
