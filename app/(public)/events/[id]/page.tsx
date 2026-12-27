import { eventService } from "@/src/features/events/services/EventService"
import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"
import { Suspense } from "react"
import { CalendarDaysIcon, ClockIcon, MapPinIcon, UsersIcon, VideoCameraIcon, BuildingOffice2Icon } from "@heroicons/react/24/outline"
import EventLocationMap from "@/src/features/events/components/EventLocationMap"
import { displayDate } from "@/src/shared/utils/date"
import AttendeesToggleBotton from "@/src/features/events/components/AttendeesToggleBotton"
import { pluralize } from "@/src/shared/utils/string"

export async function generateMetadata(props: PageProps<"/events/[id]">) {
    const { id } = await props.params
    const result = await eventService.getEventById(id)

    return {
        title: generatePageTitle(result.title),
        openGraph: {
            images: [
                {
                    url: result.image,
                    width: 1000,
                    height: 600,
                    alt: `Imagen del evento: ${result.title}`
                }
            ],
            locale: "es_ES",
            type: "website"
        }
    }
}

export default function EventsPage(props: PageProps<"/events/[id]">) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[60vh] items-center justify-center">
                    <Spinner size="lg" color="verde" />
                </div>
            }
        >
            <EventsPageContent params={props.params} />
        </Suspense>
    )
}

async function EventsPageContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params

    const { session } = await requireAuth()

    const event = await eventService.getEventWithDetails(id, session?.user)
    if (event.context.isPastEvent) throw new Error("El evento ya no se encuentra disponible")
    const data = event.data

    const { virtual: isVirtual, location, admin } = event.data

    return (
        <main className="min-h-screen bg-[#09090F] text-white">

            <div className="border-b border-white/0.06 bg-[#0D0D16]">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5  sm:flex-row sm:items-center sm:justify-between lg:px-8">

                    <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="text-gray-500">Categoría</span>

                        <Link
                            href={`/categories/${data.categoryId}`}
                            className="font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                        >
                            {data.category.name}
                        </Link>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="text-gray-500">Organizado por</span>

                        <Link
                            href={`/communities/${data.communityId}`}
                            className="font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                        >
                            {data.community.name}
                        </Link>
                    </div>

                </div>
            </div>


            {/* Contenido */}
            <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
                <header className="mb-10">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                        <div className="flex flex-wrap items-center gap-4">
                            <span className={` rounded-full border px-3 py-1.5 text-xs font-semibold border-cyan-500/20 bg-cyan-500/10 text-cyan-400`}>
                                {isVirtual ? "Evento virtual" : "Evento presencial"}
                            </span>

                            <span className="text-sm text-gray-500">
                                Evento de {data.community.name}
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            {!session?.user && (
                                <p className="text-muted">
                                    Confirma tu asistencia
                                    {" "}
                                    <Link
                                        href="/auth/create-account"
                                        className="font-semibold text-cyan-400 hover:text-violet-400 transition-colors"
                                    >
                                        creando una cuenta
                                    </Link>
                                </p>
                            )}

                            {event.permissions && !event.context.isAdmin && (
                                <AttendeesToggleBotton
                                    eventId={event.data.id}
                                    permissions={event.permissions}
                                />
                            )}
                        </div>

                    </div>

                    <Heading
                        color="verde"
                        className="max-w-4xl text-left! text-3xl sm:text-4xl lg:text-5xl"
                    >
                        {data.title}
                    </Heading>

                </header>

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

                    {/* Información principal */}
                    <section className="space-y-8 lg:col-span-2">

                        {/* Imagen */}
                        <div className="group relative aspect-video overflow-hidden rounded-3xl border border-white/8 bg-[#151522]">
                            <Image
                                src={data.image}
                                alt={`Imagen del evento: ${data.title}`}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 66vw"
                                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
                        </div>

                        {/* Descripción */}
                        <div className="rounded-3xl border border-white/[0.07] bg-[#11111B] p-6 sm:p-8">

                            <div className="mb-6 flex items-center gap-3">
                                <div className="h-7 w-1 rounded-full bg-emerald-400" />

                                <h2 className="text-xl font-semibold">
                                    Acerca del evento
                                </h2>
                            </div>

                            <p className="whitespace-pre-line text-sm leading-8 text-gray-400 sm:text-base">
                                {data.details}
                            </p>

                        </div>

                        {!data.virtual && data.location && (
                            <EventLocationMap
                                address={data.location.address}
                                lat={data.location.lat}
                                lng={data.location.lng}
                                placeName={data.location.placeName}
                            />
                        )}

                        <Link
                            href={`/communities/${data.communityId}`}
                            className="group flex items-center justify-between gap-4 rounded-3xl border border-white/[0.07] bg-[#11111B] p-6 transition-all duration-300 hover:border-emerald-500/30 hover:bg-[#151522] sm:p-8"
                        >
                            <div>
                                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Comunidad organizadora
                                </p>

                                <h3 className="text-lg font-semibold transition-colors group-hover:text-emerald-400 sm:text-xl">
                                    {data.community.name}
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Conoce a la comunidad y sus actividades.
                                </p>
                            </div>

                            <span className="text-2xl text-gray-500 transition-all group-hover:translate-x-1 group-hover:text-emerald-400">
                                →
                            </span>
                        </Link>

                    </section>


                    <aside className="lg:sticky lg:top-8">

                        <div className="overflow-hidden rounded-3xl border border-white/8 bg-[#11111B]">

                            <div className="border-b border-white/[0.07] p-6">
                                <h2 className="text-lg font-semibold">
                                    Información del evento
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Todo lo que necesitas saber.
                                </p>
                            </div>

                            <div className="space-y-6 p-6">

                                {/* Fecha */}
                                <div className="flex gap-4">
                                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                                        <CalendarDaysIcon className="size-5" />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-xs text-gray-500">
                                            Fecha
                                        </p>

                                        <p className="mt-1 text-sm font-medium capitalize text-gray-200">
                                            {displayDate(event.data.date)}
                                        </p>
                                    </div>
                                </div>

                                {/* Hora */}
                                <div className="flex gap-4">
                                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                        <ClockIcon className="size-5" />
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Hora
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-gray-200">
                                            {data.time}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className={`flex size-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400`}>
                                        {isVirtual
                                            ? <VideoCameraIcon className="size-5" />
                                            : <BuildingOffice2Icon className="size-5" />
                                        }
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Modalidad
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-gray-200">
                                            {isVirtual ? "En línea" : "Presencial"}
                                        </p>
                                    </div>
                                </div>

                                {/* Ubicación */}
                                {!isVirtual && location && (
                                    <div className="flex gap-4">
                                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-pink-500/10 text-pink-400">
                                            <MapPinIcon className="size-5" />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs text-gray-500">
                                                Ubicación
                                            </p>

                                            <p className="mt-1 text-sm font-medium text-gray-200">
                                                {location.placeName}
                                            </p>

                                            <p className="mt-1 text-xs leading-5 text-gray-500">
                                                {location.address}, {location.city}, {location.country}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <div className="flex gap-4">
                                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                                        <UsersIcon className="size-5" />
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Cupo
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-gray-200">
                                            {data.availableSeats} {pluralize("persona", data.availableSeats)}
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <div className="border-t border-white/[0.07] p-6">
                                <Link
                                    href={`/communities/${data.communityId}`}
                                    className="flex w-full items-center justify-center rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-[#07120C] transition-all duration-300 hover:bg-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.15)]"
                                >
                                    Explorar comunidad
                                </Link>
                            </div>

                        </div>


                        <section className="rounded-2xl border border-white/[0.07] bg-[#11111B] p-6">
                            <p className="mb-5 text-xs font-semibold tracking-widest text-white/40">
                                ORGANIZADOR
                            </p>

                            <div className="flex items-center gap-4">
                                {admin.image ? (
                                    <Image
                                        src={admin.image}
                                        alt={admin.name}
                                        width={56}
                                        height={56}
                                        className="size-16 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="flex size-14 items-center justify-center rounded-full bg-emerald-500/10 text-xl font-semibold text-emerald-400">
                                        {admin.name.charAt(0).toUpperCase()}
                                    </div>
                                )}

                                <div>
                                    <h3 className="font-semibold text-white">
                                        {event.data.admin.name}
                                    </h3>

                                    <p className="mt-1 text-sm text-white/40">
                                        Organizador del evento
                                    </p>
                                </div>
                            </div>
                        </section>

                    </aside>

                </div>
            </div>
        </main>
    )
}
