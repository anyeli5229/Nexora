import { Route } from 'next'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { BellIcon, FolderIcon, HomeIcon, UsersIcon } from '@heroicons/react/24/outline'

export const navigation = [
  { name: 'Panel de administración', href: '/dashboard', icon: HomeIcon },
  { name: 'Comunidades', href: '/dashboard/communities', icon: UsersIcon },
  { name: 'Eventos / Reuniones', href: '/dashboard/events', icon: FolderIcon },
  { name: 'Notificaciones', href: '/dashboard/notifications', icon: BellIcon },
]

export default function DashboardNavigation() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-1 flex-col">

      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-[0.15em] text-gray-500">
        General
      </p>

      <ul className="flex flex-col gap-2">

        {navigation.map((item) => {
          const isActive = pathname === item.href ||
            (item.href !== '/dashboard' && pathname.startsWith(`${item.href}/`))

          return (
            <li key={item.name}>
              <Link
                href={item.href as Route}
                className={`group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-violet-500/15 text-violet-300'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >

                {isActive && (
                  <span className="absolute left-0 h-7 w-1 rounded-r-full bg-violet-400" />
                )}

                <item.icon
                  className={`size-5 shrink-0 transition-colors ${
                    isActive
                      ? 'text-violet-400'
                      : 'text-gray-500 group-hover:text-violet-300'
                  }`}
                />

                <span>{item.name}</span>

                {isActive && (
                  <span className="ml-auto size-1.5 rounded-full bg-violet-400" />
                )}

              </Link>
            </li>
          )
        })}

      </ul>

    </nav>
  )
}