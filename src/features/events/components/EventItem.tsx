import Image from "next/image"
import Link from "next/link"
import { CalendarDaysIcon, UsersIcon } from "@heroicons/react/24/outline"
import EventDropdownMenu from "./EventDropdownMenu"
import { pluralize } from "@/src/shared/utils/string"
import { SelectEvent } from "../types/events.types"


type EventItemProps = {
    event: {
        data: SelectEvent,
        attendenceCount: number,
        context: {
            isAdmin: boolean
        }
        permissions: {
            canViewAttendes: boolean
            canEdit: boolean
            canDelete: boolean
        }
    }
}

export default function EventItem({ event }: EventItemProps) {
    const { data, permissions, attendenceCount } = event

    const href = `/events/${data.id}`

    return (
        <li className="group overflow-hidden rounded-2xl border border-white/10 bg-[#151522]/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-400/40 hover:bg-[#1A1A2A] hover:shadow-xl hover:shadow-pink-950/20">

            <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-5">

                {/* Imagen */}
                <Link
                    href={href}
                    className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl bg-[#222234] sm:h-28 sm:w-28"
                >
                    {data.image ? (
                        <Image
                            src={data.image}
                            alt={`Imagen de ${data.title}`}
                            fill
                            sizes="(max-width: 640px) 100vw, 112px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-pink-500/20 to-violet-500/20">
                            <CalendarDaysIcon className="size-10 text-pink-300" />
                        </div>
                    )}

                    <span className="absolute bottom-2 left-2 rounded-lg border border-white/10 bg-black/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                        {data.virtual ? "Virtual" : "Presencial"}
                    </span>
                </Link>

                {/* Información */}
                <div className="min-w-0 flex-1">

                    <div className="flex items-start justify-between gap-3">

                        <Link
                            href={href}
                            className="inline-block text-lg font-semibold text-[#F4F4F8] transition-colors hover:text-pink-300"
                        >
                            {data.title}
                        </Link>

                        <div className="shrink-0">
                            <EventDropdownMenu
                                event={data}
                                permissions={permissions}
                            />
                        </div>

                    </div>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-400">
                        {data.details}
                    </p>

                    {/* Datos del evento */}
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">

                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <CalendarDaysIcon className="size-4 shrink-0 text-pink-400" />
                            <span>
                                {data.date} · {data.time}
                            </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            <UsersIcon className="size-4 shrink-0 text-pink-400" />
                            <span>
                                {attendenceCount} {pluralize("asistente", attendenceCount)}
                            </span>
                        </div>

                    </div>

                </div>

            </div>
        </li>
    )
}