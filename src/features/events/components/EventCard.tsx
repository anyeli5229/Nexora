import { SelectEvent } from "../types/events.types"
import Image from "next/image"
import Link from "next/link"

type EventCardProps = {
    event: SelectEvent
}

export default function EventCard({ event }: EventCardProps) {
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#151522] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-950/20">

            <Link
                href={`/events/${event.id}`}
                className="relative block aspect-16/10 overflow-hidden bg-[#202033]"
            >
                <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#09090F]/70 via-transparent to-transparent opacity-80" />


                <div className="absolute bottom-4 left-4">
                    <span className="rounded-full border border-white/15 bg-[#09090F]/75 px-3 py-1.5 text-[10px] font-bold tracking-wider text-white backdrop-blur-md">
                        {event.virtual ? "VIRTUAL" : "PRESENCIAL"}
                    </span>
                </div>
            </Link>

            <div className="flex flex-1 flex-col p-5">

                <h3 className="line-clamp-2 text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-cyan-300">
                    {event.title}
                </h3>

                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-gray-400">
                    {event.details}
                </p>


                <div className="mt-6 border-t border-white/[0.07] pt-4">
                    <Link
                        href={`/events/${event.id}`}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/15"
                    >
                        Ver evento
                    </Link>
                </div>
            </div>
        </article>
    )
}