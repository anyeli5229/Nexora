import { eventService } from "@/src/features/events/services/EventService"
import { requireAuth } from "@/src/lib/auth-server"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import EventLocationMap from "@/src/features/events/components/EventLocationMap"
import AttendeesToggleBotton from "@/src/features/events/components/AttendeesToggleBotton"
import { displayDate } from "@/src/shared/utils/date"
import Image from "next/image"
import Link from "next/link"
import { Metadata } from "next"
import { Suspense } from "react"
import { CalendarDaysIcon, ClockIcon, MapPinIcon, VideoCameraIcon, BuildingOffice2Icon, UsersIcon, UserCircleIcon } from "@heroicons/react/24/outline"


export async function generateMetadata(props: PageProps<"/events/[id]">): Promise<Metadata> {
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

    if (event.context.isPastEvent) {
        throw new Error("El evento ya no se encuentra disponible")
    }

    const data = event.data
    const { virtual: isVirtual, location, admin } = data

    return (
        <main className="min-h-screen bg-[#09090F] px-4 py-10 text-white sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl space-y-8">

                {/* BANNER DEL EVENTO */}
                <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[#151522]">

                    {/* Fondo del banner */}
                    <div className="absolute inset-0 -z-10 overflow-hidden">
                        <div className="absolute inset-0 bg-linear-to-br from-[#35245B] via-[#252044] to-[#102D40]" />

                        <div className="absolute -right-20 -top-32 size-96 rounded-full border border-white/5" />

                        <div className="absolute -right-8 -top-20 size-72 rounded-full border border-white/5" />

                        <div className="absolute -bottom-40 -left-20 size-96 rounded-full border border-white/4" />

                        <div className="absolute inset-0 bg-linear-to-t from-[#09090F]/40 to-transparent" />
                    </div>

                    <div className="relative p-6 sm:p-8 lg:p-10">

                        {/* Etiquetas */}
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">

                            <div className="flex items-center gap-2">
                                <span
                                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${isVirtual
                                        ? "border-blue-400/20 bg-blue-400/10 text-blue-300"
                                        : "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                                        }`}
                                >
                                    {isVirtual ? (
                                        <VideoCameraIcon className="size-4" />
                                    ) : (
                                        <MapPinIcon className="size-4" />
                                    )}

                                    {isVirtual ? "Evento virtual" : "Evento presencial"}
                                </span>

                                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300">
                                    {data.category.name}
                                </span>
                            </div>

                            <div className="mt-5 md:mt-0">

                                {session?.user ? (
                                    event.permissions && !event.context.isAdmin && (
                                        <AttendeesToggleBotton
                                            eventId={data.id}
                                            permissions={event.permissions}
                                        />
                                    )
                                ) : (
                                    <p className="text-sm text-gray-300">
                                        ¿Quieres asistir a este evento?{" "}
                                        <Link
                                            href="/auth/create-account"
                                            className="font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
                                        >
                                            Crea una cuenta
                                        </Link>{" "}
                                        para confirmar tu asistencia.
                                    </p>
                                )}

                            </div>

                        </div>

                        <div className="max-w-4xl">

                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                                Evento de {data.community.name}
                            </p>

                            <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                                {data.title}
                            </h1>

                        </div>

                        <div className="mt-8 flex flex-wrap items-center justify-between mx-5 gap-x-8 gap-y-4 border-t border-white/10 pt-6">

                            <div className="flex items-center gap-3">
                                <div className="flex size-11 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/10">
                                    <CalendarDaysIcon className="size-5 text-emerald-300" />
                                </div>

                                <div>
                                    <p className="text-xs text-gray-400">
                                        Fecha
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-white">
                                        {displayDate(data.date)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="flex size-11 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/10">
                                    <ClockIcon className="size-5 text-emerald-300" />
                                </div>

                                <div>
                                    <p className="text-xs text-gray-400">
                                        Hora
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-white">
                                        {data.time}
                                    </p>
                                </div>
                            </div>

                        </div>

                    </div>

                    <div className="h-1 bg-linear-to-r from-emerald-400 via-cyan-400 to-emerald-400" />

                </section>


                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

                    <div className="space-y-6 lg:col-span-2">

                        <section className="relative aspect-video overflow-hidden rounded-3xl border border-white/10 bg-[#151522]">

                            <Image
                                src={data.image}
                                alt={`Imagen del evento ${data.title}`}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 66vw"
                                className="object-cover"
                            />

                        </section>

                        <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#151522]">

                            <div className="border-b border-white/[0.07] bg-linear-to-r from-emerald-500/10 to-transparent px-6 py-5">

                                <h2 className="text-lg font-semibold text-white">
                                    Sobre este evento
                                </h2>

                            </div>

                            <div className="p-6">

                                <p className="whitespace-pre-line text-sm leading-7 text-gray-300 sm:text-base">
                                    {data.details}
                                </p>

                            </div>

                        </section>

                        {!isVirtual && location && (
                            <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#151522]">

                                <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#151522]">
                                    <div className="border-b border-white/[0.07] bg-linear-to-r from-emerald-500/10 to-transparent px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <MapPinIcon className="size-6 text-emerald-400" />

                                            <h2 className="text-xl font-semibold text-white">
                                                Ubicación del evento
                                            </h2>
                                        </div>

                                        <p className="mt-3 text-gray-400">
                                            {location.address}
                                        </p>
                                    </div>

                                    <EventLocationMap
                                        address={location.address}
                                        lat={location.lat}
                                        lng={location.lng}
                                        placeName={location.placeName}
                                    />

                                </section>

                            </section>
                        )}

                    </div>

                    <aside className="space-y-5">
                        <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#151522]">

                            <div className="border-b border-white/[0.07] bg-linear-to-r from-emerald-500/10 to-transparent px-5 py-4">

                                <div className="flex items-center gap-2">
                                    <UsersIcon className="size-5 text-emerald-400" />

                                    <h2 className="font-semibold text-white">
                                        Comunidad
                                    </h2>
                                </div>

                            </div>

                            <div className="p-5">

                                <Link
                                    href={`/communities/${data.communityId}`}
                                    className="group block"
                                >

                                    <div className="flex items-center gap-4">

                                        <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-linear-to-br from-violet-500/20 to-emerald-500/20">

                                            <BuildingOffice2Icon className="size-7 text-emerald-300" />

                                        </div>

                                        <div className="min-w-0">

                                            <h3 className="truncate font-semibold text-white transition-colors group-hover:text-emerald-300">
                                                {data.community.name}
                                            </h3>

                                            <p className="mt-1 text-xs text-gray-400">
                                                Comunidad organizadora
                                            </p>

                                        </div>

                                    </div>

                                    <div className="mt-5 border-t border-white/[0.07] pt-4">

                                        <span className="text-sm font-medium text-emerald-300 transition-colors group-hover:text-emerald-200">
                                            Explorar comunidad
                                        </span>

                                    </div>

                                </Link>

                            </div>

                        </section>


                        <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#151522]">

                            <div className="border-b border-white/[0.07] bg-linear-to-r from-emerald-500/10 to-transparent px-5 py-4">

                                <div className="flex items-center gap-2">

                                    <UserCircleIcon className="size-5 text-emerald-400" />

                                    <h2 className="font-semibold text-white">
                                        Organizador
                                    </h2>

                                </div>

                            </div>

                            <div className="p-5">
                                <Link
                                    href={`/profiles/${admin.id}`}
                                    className="group flex items-center gap-4 rounded-xl"
                                >
                                    <div className="relative flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/5 transition-all duration-300 group-hover:border-emerald-400/50">

                                        {admin.image ? (
                                            <Image
                                                src={admin.image}
                                                alt={admin.name}
                                                fill
                                                sizes="56px"
                                                className="object-cover transition-transform duration-300 group-hover:scale-110"
                                            />
                                        ) : (
                                            <span className="text-lg font-semibold text-emerald-300">
                                                {admin.name?.charAt(0).toUpperCase()}
                                            </span>
                                        )}

                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <p className="mb-2 text-xs text-gray-400">
                                            Administrador del evento
                                        </p>

                                        <p className="truncate font-semibold text-white transition-colors group-hover:text-emerald-300">
                                            {admin.name}
                                        </p>

                                        <p className="mt-1 truncate text-xs text-gray-400">
                                            {admin.email}
                                        </p>

                                    </div>

                                </Link>
                            </div>

                        </section>

                    </aside>

                </div>

            </div>

        </main>
    )
}
