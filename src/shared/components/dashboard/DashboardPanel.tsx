"use client"

import { Suspense, useState } from 'react'
import { Dialog, DialogBackdrop, DialogPanel, TransitionChild } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Logo from '../ui/Logo'
import NotificationsPanel from './NotificationsPanel'
import UserMenu from './UserMenu'
import MobileSidebar from './MobileSidebar'
import DashboardNavigation from './DashboardNavigation'
import type { ReactNode } from "react";
import Spinner from '../ui/Spinner'

type DashboardPanelProps = {
  children: ReactNode;
}

export default function DashboardPanel({ children }: DashboardPanelProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen w-full mx-auto bg-[#09090F] text-[#F4F4F8]">

      {/* Mobile sidebar */}
      <Dialog
        open={sidebarOpen}
        onClose={setSidebarOpen}
        className="relative z-50 lg:hidden"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 data-closed:opacity-0"
        />

        <div className="fixed inset-0 flex">
          <DialogPanel
            transition
            className="relative mr-12 flex w-full max-w-xs flex-1 transform transition duration-300 ease-in-out data-closed:-translate-x-full"
          >
            <TransitionChild>
              <div className="absolute top-0 left-full flex w-12 justify-center pt-5">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="rounded-xl p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
                >
                  <span className="sr-only">Cerrar menú</span>
                  <XMarkIcon className="size-6" />
                </button>
              </div>
            </TransitionChild>

            <MobileSidebar />
          </DialogPanel>
        </div>
      </Dialog>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r border-white/10 bg-[#151522] lg:flex">

        <div className="flex h-24 items-center justify-center px-4">
          <div className="w-36">
            <Logo />
          </div>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto px-5">
          <Suspense
            fallback={
              <div className="flex flex-1 items-center justify-center py-6">
                <Spinner color="azul" size="sm" />
              </div>
            }
          >
            <DashboardNavigation />
          </Suspense>
        </div>

        <div className="border-t border-white/10 px-6 py-5">
          <p className="text-center text-xs text-gray-500">
            NEXORA · Tu espacio, tu comunidad
          </p>
        </div>
      </aside>

      {/* Main area */}
      <div className="lg:pl-72">

        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-3 border-b border-white/10 bg-[#09090F]/85 px-3 backdrop-blur-xl sm:px-6 lg:px-8">

          <div className="flex min-w-0 items-center gap-2 sm:gap-4">

            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="shrink-0 rounded-xl border border-white/10 bg-[#151522] p-2 text-gray-400 transition hover:border-violet-500/40 hover:text-white lg:hidden"
            >
              <span className="sr-only">Abrir menú</span>
              <Bars3Icon className="size-6" />
            </button>

            <div className="w-24 sm:w-28 lg:hidden">
              <Logo />
            </div>

          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-5">
            <NotificationsPanel />
            <div className="h-7 w-px bg-white/10" />
            <UserMenu />
          </div>

        </header>

        <main className="min-h-[calc(100dvh-5rem)] w-full min-w-0 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-7xl">
            {children}
          </div>
        </main>

      </div>
    </div>
  )
}
