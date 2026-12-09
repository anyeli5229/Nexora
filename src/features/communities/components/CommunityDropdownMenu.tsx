"use client";

import Link from "next/link";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { EllipsisVerticalIcon } from "@heroicons/react/24/outline";
import { SelectCommunity } from "../types/community.types";
import { useCommunityStore } from "../stores/community.store";

type Props = {
    community: SelectCommunity
}

export default function CommunityDropdownMenu({ community }: Props) {

    const { setOpen, setCommunity } = useCommunityStore()

    return (
        <Menu as="div" className="relative flex-none">
            <MenuButton
                className="group flex size-9 items-center justify-center rounded-xl border border-transparent text-gray-400 transition-all duration-200 hover:border-cyan-400/20 hover:bg-cyan-400/10 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50"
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
                        {community.name}
                    </p>
                </div>

                <MenuItem>
                    <Link
                        href={`/dashboard/communities/${community.id}/members`}
                        className="flex items-center rounded-lg px-3 py-2.5 text-sm text-gray-300 transition-colors data-focus:bg-cyan-400/10 data-focus:text-cyan-300"
                    >
                        Ver miembros
                    </Link>
                </MenuItem>

                <MenuItem>
                    <Link
                        href={`/dashboard/communities/${community.id}/edit`}
                        className="flex items-center rounded-lg px-3 py-2.5 text-sm text-gray-300 transition-colors data-focus:bg-cyan-400/10 data-focus:text-cyan-300"
                    >
                        Editar comunidad
                    </Link>
                </MenuItem>

                <div className="my-1 border-t border-white/5" />

                <MenuItem>
                    <button
                        type="button"
                        onClick={() => {
                            setOpen(true)
                            setCommunity(community)
                        }}
                        className="flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm text-red-400 transition-colors data-focus:bg-red-400/10 data-focus:text-red-300"
                    >
                        Eliminar comunidad
                    </button>
                </MenuItem>
            </MenuItems>
        </Menu>
    )
}