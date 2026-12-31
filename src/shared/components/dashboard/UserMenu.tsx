import Link from 'next/link'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { ChevronDownIcon, UserCircleIcon, UserIcon, ShieldCheckIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline'
import { signOut } from '@/src/lib/auth-client'
import { redirect } from 'next/navigation'

type UserMenuProps = {
  userId : string
}

export default function UserMenu({userId} : UserMenuProps) {
  return (
    <Menu as="div" className="relative">

      <MenuButton className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#151522] px-3 py-2 text-gray-300 transition hover:border-violet-500/40 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-violet-500">

        <UserCircleIcon className="size-6 text-violet-400" />

        <span className="hidden text-sm font-medium sm:block">
          Mi cuenta
        </span>

        <ChevronDownIcon className="hidden size-4 text-gray-500 sm:block" />

      </MenuButton>

      <MenuItems
        transition
        anchor="bottom end"
        className="z-50 mt-2 w-56 origin-top-right rounded-xl border border-white/10 bg-[#151522] p-1.5 shadow-2xl shadow-black/40 transition duration-150 ease-out [--anchor-gap:8px] data-closed:scale-95 data-closed:opacity-0"
      >

        <div className="border-b border-white/10 px-3 py-3">
          <p className="text-sm font-semibold text-white">
            Mi cuenta
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Configuración personal
          </p>
        </div>

        <MenuItem>
          <Link
            href={`/profiles/${userId}`}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-400 transition data-focus:bg-white/5 data-focus:text-white"
          >
            <UserIcon className="size-5" />
            Ver perfil
          </Link>
        </MenuItem>

        <MenuItem>
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-400 transition data-focus:bg-white/5 data-focus:text-white"
          >
            <UserCircleIcon className="size-5" />
            Administrar perfil
          </Link>
        </MenuItem>

        <MenuItem>
          <Link
            href="/dashboard/security"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-400 transition data-focus:bg-white/5 data-focus:text-white"
          >
            <ShieldCheckIcon className="size-5" />
            Seguridad
          </Link>
        </MenuItem>

        <div className="my-1 border-t border-white/10" />

        <MenuItem>
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-400 transition data-focus:bg-red-500/10"
            onClick={async () => {
                await signOut({
                    fetchOptions: {
                        onSuccess: () => {
                            redirect("/auth/login")
                        }
                    }
                })
            }}
          >
            <ArrowRightOnRectangleIcon className="size-5" />
            Cerrar sesión
          </button>
        </MenuItem>

      </MenuItems>
    </Menu>
  )
}