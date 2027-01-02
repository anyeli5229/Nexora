import { eventService } from "@/src/features/events/services/EventService"
import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { Suspense } from "react"
import EventItem from "@/src/features/events/components/EventItem"
import DeleteEventDialog from "@/src/features/events/components/DeleteEventDialog"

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
            <Heading className="text-center" color="rosa">
                {title}
            </Heading>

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

            {events.length ? (
                <div className="grid grid-cols-1 gap-5">
                    {events.map((event) => (
                        <EventItem
                            key={event.data.id}
                            event={event}
                        />
                    ))}
                </div>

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

            <DeleteEventDialog/>

        </div>
    )
}
