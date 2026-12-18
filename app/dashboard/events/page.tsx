import { eventService } from "@/src/features/events/services/EventService"
import EventDropdownMenu from "@/src/features/events/components/EventDropdownMenu"
import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { formatEventDate } from "@/src/shared/utils/date"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { pluralize } from "@/src/shared/utils/string"
import { CalendarDaysIcon, ClockIcon, MapPinIcon, UsersIcon, VideoCameraIcon } from "@heroicons/react/24/outline"
import { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { Suspense } from "react"

const title = "Administra tus eventos"

export const metadata: Metadata = {
    title: generatePageTitle(title)
}

export default function EventsPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner color="rosa" size="lg" />
                </div>
            }
        >
            <EventsPageContent />
        </Suspense>
    )
}

async function EventsPageContent() {
    const { session } = await requireAuth()
    if (!session) redirect("/auth/login")

    const events = await eventService.getUpcomingEventByUser(session.user)

    return (
        <div className="space-y-8">
            <div>
                <Heading className="text-center" color="rosa">
                    {title}
                </Heading>

                <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-3">
                    Organiza, administra y da seguimiento a tus eventos.
                </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-between gap-4">

                <Link
                    href="/dashboard/events/create"
                    className="flex items-center justify-center rounded-xl bg-linear-to-r from-pink-400 via-fuchsia-500 to-violet-500 shadow-pink-500/20 hover:shadow-pink-500/40 text-white text-sm lg:text-base font-semibold py-3 px-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                >
                    Crear evento
                </Link>

                <Link
                    href="/dashboard/communities/joined"
                    className="flex items-center justify-center rounded-xl border border-pink-500/30 bg-pink-500/10 hover:bg-pink-500/20 hover:border-pink-400 text-pink-500 text-sm lg:text-base font-semibold py-3 px-6 transition-all duration-300 hover:-translate-y-0.5"
                >
                    Eventos a los que te uniste
                </Link>

            </div>

            {events.length > 0 ? (

                <section className="space-y-5">

                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                            Próximos eventos:
                        </h2>

                        <span className="text-sm text-gray-500 dark:text-gray-400">
                            {events.length} {pluralize("evento", events.length)}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-5">

                        {events.map(({ data, permissions, context, attendenceCount }) => (

                            <article
                                key={data.id}
                                className="group overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#151522] shadow-sm hover:shadow-xl hover:shadow-pink-500/5 hover:border-pink-500/30 transition-all duration-300"
                            >

                                <div className="flex flex-col md:flex-row">

                                    <div className="relative w-full md:w-64 lg:w-72 shrink-0 overflow-hidden">

                                        <img
                                            src={data.image}
                                            alt={data.title}
                                            className="w-full h-62 md:h-full min-h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                                        />

                                        <span className="absolute top-4 left-4 rounded-lg px-3 py-1.5 text-xs font-semibold bg-black/70 text-white backdrop-blur-md">
                                            {data.virtual ? "Virtual" : "Presencial"}
                                        </span>

                                    </div>


                                    <div className="flex flex-1 flex-col justify-between gap-5 p-5 lg:p-6">

                                        <div className="space-y-4">

                                            <div className="flex items-start justify-between gap-3">

                                                <div className="min-w-0">
                                                    <h3 className="my-3 text-xl font-medium text-gray-900 dark:text-white group-hover:text-pink-500 transition-colors mt-1">
                                                        {data.title}
                                                    </h3>
                                                </div>

                                                <EventDropdownMenu
                                                    event={data}
                                                    permissions={permissions}
                                                />

                                            </div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
                                                {data.details}
                                            </p>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">

                                                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                    <CalendarDaysIcon className="size-5 text-pink-500 shrink-0" />
                                                    <span>{data.date}</span>
                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                    <ClockIcon className="size-5 text-pink-500 shrink-0" />
                                                    <span>
                                                        {data.time} ({formatEventDate(data.date, data.time)})
                                                    </span>
                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">

                                                    {data.virtual ? (
                                                        <VideoCameraIcon className="size-5 text-pink-500 shrink-0" />
                                                    ) : (
                                                        <MapPinIcon className="size-5 text-pink-500 shrink-0" />
                                                    )}

                                                    <span>
                                                        {data.virtual ? "Evento en línea" : "Evento presencial"}
                                                    </span>

                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                                    <UsersIcon className="size-5 text-pink-500 shrink-0" />
                                                    <span>
                                                        {attendenceCount} {pluralize("asistente", attendenceCount)}
                                                    </span>
                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            </article>

                        ))}

                    </div>

                </section>

            ) : (
                <div className="flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-gray-300 dark:border-white/10 bg-gray-50 dark:bg-[#151522] px-6 py-16">

                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Todavía no tienes eventos
                    </h2>

                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md">
                        Cuando crees un evento, aparecerá aquí para que puedas administrarlo.
                    </p>

                    <Link
                        href="/dashboard/events/create"
                        className="mt-6 rounded-xl bg-linear-to-r from-pink-400 via-fuchsia-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-pink-500/20"
                    >
                        Crear mi primer evento
                    </Link>

                </div>

            )}

        </div>
    )
}
