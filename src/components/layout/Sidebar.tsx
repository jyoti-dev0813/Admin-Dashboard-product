import { NavLink } from 'react-router-dom'
import { Logo } from '@/components/layout/Logo'
import { navigation } from '@/config/navigation'
import { cn } from '@/lib/cn'
import { useUiStore } from '@/stores/uiStore'

export function Sidebar({ mobile = false }: { mobile?: boolean }) {
  const collapsed = useUiStore((state) => state.collapsed) && !mobile
  const setMobileOpen = useUiStore((state) => state.setMobileOpen)

  return (
    <aside
      className={cn(
        'flex h-full flex-col bg-sidebar text-sidebar-text',
        collapsed ? 'w-[76px]' : 'w-64',
      )}
    >
      <div className={cn('flex h-16 items-center border-b border-white/5 px-4', collapsed && 'justify-center px-2')}>
        <Logo compact={collapsed} light />
      </div>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {navigation.map((group) => (
          <div key={group.label}>
            {!collapsed ? (
              <p className="mb-2 px-2 text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                {group.label}
              </p>
            ) : null}
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors',
                        collapsed && 'justify-center px-0',
                        isActive
                          ? 'bg-white/10 text-white'
                          : 'text-slate-400 hover:bg-white/5 hover:text-white',
                      )
                    }
                    title={item.label}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed ? item.label : null}
                  </NavLink>
                )
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  )
}
