import { Bell, Menu, Moon, PanelLeft, Search, Sun } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Avatar } from '@/components/ui/Avatar'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown'
import { IconButton } from '@/components/ui/IconButton'
import { SearchInput } from '@/components/ui/SearchInput'
import { routeTitles } from '@/config/navigation'
import { formatDateTime } from '@/lib/format'
import { useAuthStore } from '@/stores/authStore'
import { useDataStore } from '@/stores/dataStore'
import { useThemeStore } from '@/stores/themeStore'
import { useUiStore } from '@/stores/uiStore'

export function Topbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)
  const notifications = useDataStore((state) => state.notifications)
  const markAll = useDataStore((state) => state.markAllNotificationsRead)
  const markRead = useDataStore((state) => state.markNotificationRead)
  const mode = useThemeStore((state) => state.mode)
  const setMode = useThemeStore((state) => state.setMode)
  const toggleCollapsed = useUiStore((state) => state.toggleCollapsed)
  const setMobileOpen = useUiStore((state) => state.setMobileOpen)
  const [query, setQuery] = useState('')
  const unread = notifications.filter((item) => !item.read).length
  const isDark = document.documentElement.classList.contains('dark')

  const crumbs = useMemo(() => {
    const segment = `/${location.pathname.split('/')[1] ?? ''}`
    const title = routeTitles[segment] ?? 'Workspace'
    return [
      { label: 'Nexora', to: '/dashboard' },
      { label: title },
    ]
  }, [location.pathname])

  const results = useMemo(() => {
    const value = query.trim().toLowerCase()
    if (!value) return []
    return Object.entries(routeTitles)
      .filter(([, label]) => label.toLowerCase().includes(value))
      .map(([to, label]) => ({ to, label }))
  }, [query])

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 lg:px-6">
        <IconButton label="Open navigation" className="lg:hidden" onClick={() => setMobileOpen(true)}>
          <Menu className="h-4 w-4" />
        </IconButton>
        <IconButton label="Collapse sidebar" className="hidden lg:inline-flex" onClick={toggleCollapsed}>
          <PanelLeft className="h-4 w-4" />
        </IconButton>
        <div className="hidden min-w-0 md:block">
          <Breadcrumb items={crumbs} />
        </div>
        <div className="relative ml-auto min-w-0 flex-1 sm:max-w-xs">
          <SearchInput
            placeholder="Search pages..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Global search"
          />
          {results.length > 0 ? (
            <div className="absolute top-11 right-0 left-0 rounded-lg border border-border bg-surface p-1 shadow-float">
              {results.map((result) => (
                <button
                  key={result.to}
                  type="button"
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-surface-2"
                  onClick={() => {
                    navigate(result.to)
                    setQuery('')
                  }}
                >
                  <Search className="h-3.5 w-3.5 text-muted" />
                  {result.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <IconButton
          label="Toggle theme"
          onClick={() => setMode(isDark || mode === 'dark' ? 'light' : 'dark')}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </IconButton>
        <Dropdown
          trigger={
            <IconButton label="Notifications" className="relative">
              <Bell className="h-4 w-4" />
              {unread > 0 ? (
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
              ) : null}
            </IconButton>
          }
        >
          <div className="flex items-center justify-between px-3 py-2">
            <p className="text-sm font-medium text-text">Notifications</p>
            <button type="button" className="text-xs text-primary" onClick={markAll}>
              Mark all read
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.map((item) => (
              <button
                key={item.id}
                type="button"
                className="block w-full rounded-md px-3 py-2 text-left hover:bg-surface-2"
                onClick={() => markRead(item.id)}
              >
                <p className="text-sm font-medium text-text">{item.title}</p>
                <p className="text-xs text-muted">{item.body}</p>
                <p className="mt-1 text-[11px] text-muted">{formatDateTime(item.createdAt)}</p>
              </button>
            ))}
          </div>
        </Dropdown>
        <Dropdown
          trigger={
            <button type="button" className="flex items-center gap-2 rounded-full">
              <Avatar name={user?.name ?? 'Guest'} size="sm" />
            </button>
          }
        >
          <div className="px-3 py-2">
            <p className="text-sm font-medium text-text">{user?.name}</p>
            <p className="text-xs text-muted">{user?.email}</p>
          </div>
          <DropdownItem onClick={() => navigate('/settings')}>Settings</DropdownItem>
          <DropdownItem
            onClick={() => {
              logout()
              navigate('/login')
            }}
          >
            Sign out
          </DropdownItem>
        </Dropdown>
        <Link to="/" className="hidden text-xs text-muted hover:text-text xl:inline">
          Product site
        </Link>
      </div>
    </header>
  )
}
