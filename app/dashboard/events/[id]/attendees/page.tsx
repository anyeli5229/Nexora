import { eventService } from "@/src/features/events/services/EventService"
import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"
import { Suspense } from "react"

const title = "Asistentes confirmados"

export async function generateMetadata(props: PageProps<"/dashboard/events/[id]/attendees">) {
    const { id } = await props.params
    const result = await eventService.getEventById(id)

    return {
        title: generatePageTitle(`${title} - ${result.title}`)
    }
}


export default function EventAttendeesPage(props: PageProps<"/dashboard/events/[id]/attendees">) {

    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner size="lg" color="violeta" />
                </div>
            }
        >
            <EditEventContent params={props.params} />
        </Suspense>
    )
}

async function EditEventContent({ params }: { params: Promise<{ id: string }> }) {

    const { id } = await params

    const { session } = await requireAuth()
    if (!session) redirect("/auth/login")

    const { event, attendees } = await eventService.getEventAttendees(id, session.user)

    return (
        <>
            <Heading className="text-center" color="violeta">
                {event.title}
            </Heading>

            <Link
                href="/dashboard/events"
                className="inline-flex items-center gap-2 mt-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-purple-400/40 text-gray-300 hover:text-white text-sm font-medium sm:py-3 px-5 py-2 transition-all duration-300"
            >
                Volver a mis eventos
            </Link>

            <div className="mx-auto mt-10 max-w-3xl">

                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-white">
                            Lista de asistentes
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Personas que han confirmado su asistencia.
                        </p>
                    </div>
                </div>

                {attendees.length ? (
                    <ul role="list" className="divide-y divide-white/6 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#11111B]">

                        {attendees.map(({ user }) => (
                            <li
                                key={user.id}
                                className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/2.5 sm:px-6"
                            >

                                {user.image ? (
                                    <Image
                                        src={user.image}
                                        alt={user.name}
                                        width={44}
                                        height={44}
                                        className="size-11 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-violet-500/10 font-semibold text-violet-400">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                )}

                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-medium text-gray-100">
                                        {user.name}
                                    </p>
                                    <p className="truncate text-sm text-gray-500">
                                        {user.email}
                                    </p>
                                </div>
                            </li>
                        ))}

                    </ul>
                ) : (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#11111B] px-6 py-16 text-center">

                        <h3 className="text-lg font-semibold text-white">
                            Aún no hay asistentes
                        </h3>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                            Cuando alguien confirme su asistencia, aparecerá en esta lista.
                        </p>
                    </div>
                )}
            </div>

        </>
    )

}
