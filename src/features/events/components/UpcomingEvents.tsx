import { eventService } from "../services/EventService"
import EventCard from "./EventCard"
import Link from "next/link"
import { ArrowRightIcon, CalendarDaysIcon } from "@heroicons/react/24/outline"
import { connection } from "next/server"
import { Suspense } from "react"

async function UpcomingEventsContent() {
    await connection()

    const events = await eventService.getUpcomingEvents()

    return (
        <section className="relative overflow-hidden bg-[#09090F] px-5 py-20 sm:px-8 lg:py-24">
            <div className="pointer-events-none absolute -right-40 top-20 size-96 rounded-full bg-cyan-500/5 blur-3xl" />

            <div className="relative mx-auto max-w-7xl">
                <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <CalendarDaysIcon className="size-5 text-cyan-400" />
                            <span className="text-xs font-bold tracking-[0.2em] text-cyan-300">
                                NO TE LO PIERDAS
                            </span>
                        </div>

                        <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Próximos eventos
                        </h2>

                        <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400 sm:text-base">
                            Descubre nuevas experiencias, comparte tus intereses
                            y encuentra personas con quienes conectar.
                        </p>
                    </div>

                    <Link
                        href="/events"
                        className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
                    >
                        Explorar eventos
                    </Link>
                </div>


                {events.length ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {events.map((event) => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-white/10 bg-[#151522] px-6 py-14 text-center">
                        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-cyan-400/15 bg-cyan-400/10">
                            <CalendarDaysIcon className="size-7 text-cyan-300" />
                        </div>

                        <h3 className="mt-5 text-lg font-semibold text-white">
                            Todavía no hay eventos próximos
                        </h3>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-400">
                            Pronto habrá nuevas actividades para descubrir.
                            Mientras tanto, explora las comunidades de Nexora.
                        </p>

                        <Link
                            href="/communities"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition-colors hover:bg-cyan-400/15"
                        >
                            Explorar comunidades
                            <ArrowRightIcon className="size-4" />
                        </Link>
                    </div>
                )}

            </div>
        </section>
    )
}

export default function UpcomingEvents() {
    return (
        <Suspense fallback={<div className="min-h-80" />}>
            <UpcomingEventsContent />
        </Suspense>
    )
}
