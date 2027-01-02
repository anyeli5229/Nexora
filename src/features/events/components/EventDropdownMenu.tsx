"use client";

import Link from "next/link";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { EllipsisVerticalIcon, EyeIcon, PencilSquareIcon, TrashIcon, UsersIcon } from "@heroicons/react/24/outline";
import { SelectEvent } from "../types/events.types";
import { useEventStore } from "../store/event.store";

type EventPermissions = {
    canViewAttendes: boolean
    canEdit: boolean
    canDelete: boolean
}

type Props = {
    event: SelectEvent
    permissions: EventPermissions
}

export default function EventDropdownMenu({ event, permissions }: Props) {

    const {setOpen, setEvent} = useEventStore()
    return (
        <Menu as="div" className="relative flex-none">

            <MenuButton
                className="group flex size-9 items-center justify-center rounded-xl border border-transparent text-gray-400 transition-all duration-200 hover:border-pink-400/20 hover:bg-pink-400/10 hover:text-pink-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400/50"
            >
                <span className="sr-only">Abrir menú</span>
                <EllipsisVerticalIcon
                    aria-hidden="true"
                    className="size-5 transition-transform duration-200 group-hover:scale-110"
                />
            </MenuButton>

            <MenuItems
                transition
                anchor="bottom end"
                className="z-50 mt-2 w-48 origin-top-right rounded-xl border border-white/10 bg-[#191927] p-1.5 shadow-xl shadow-black/30 outline-none transition duration-150 ease-out data-closed:scale-95 data-closed:opacity-0"
            >

                <div className="border-b border-white/5 px-3 py-2">
                    <p className="truncate text-xs font-medium text-gray-500">
                        {event.title}
                    </p>
                </div>

                <MenuItem>
                    <Link
                        href={`/events/${event.id}`}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-300 transition-colors data-focus:bg-pink-400/10 data-focus:text-pink-300"
                    >
                        <EyeIcon className="size-4" />
                        Ver evento
                    </Link>
                </MenuItem>

                {permissions.canViewAttendes && (
                    <MenuItem>
                        <Link
                            href={`/dashboard/events/${event.id}/attendees`}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-300 transition-colors data-focus:bg-pink-400/10 data-focus:text-pink-300"
                        >
                            <UsersIcon className="size-4" />
                            Ver asistentes
                        </Link>
                    </MenuItem>
                )}

                {permissions.canEdit && (
                    <MenuItem>
                        <Link
                            href={`/dashboard/events/${event.id}/edit`}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-300 transition-colors data-focus:bg-pink-400/10 data-focus:text-pink-300"
                        >
                            <PencilSquareIcon className="size-4" />
                            Editar evento
                        </Link>
                    </MenuItem>
                )}

                {permissions.canDelete && (
                    <>
                        <div className="my-1 border-t border-white/5" />

                        <MenuItem>
                            <button
                                onClick={() => {
                                    setOpen(true) 
                                    setEvent(event)
                                }}
                                type="button"
                                className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-400 transition-all duration-200 hover:bg-red-500/10 hover:text-red-300 focus-visible:bg-red-500/10 focus-visible:text-red-300 focus-visible:outline-none">
                                <TrashIcon
                                    className="size-4 shrink-0text-red-400/80transition-transform duration-200 group-hover:scale-110 group-hover:text-red-300"/>

                                <span>Eliminar evento</span>
                            </button>
                        </MenuItem>
                    </>
                )}

            </MenuItems>
        </Menu>
    )
}
