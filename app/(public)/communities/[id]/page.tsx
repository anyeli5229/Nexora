import { communityService } from "@/src/features/communities/services/CommunityService"
import { getServerSession } from "@/src/lib/auth-server"
import Spinner from "@/src/shared/components/ui/Spinner"
import CommunityActionsPanel from "@/src/features/communities/components/CommunityActionsPanel"
import { CalendarDaysIcon, InformationCircleIcon, UsersIcon, ClockIcon, UserCircleIcon } from "@heroicons/react/24/outline"
import { Suspense } from "react"
import Image from "next/image"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import { pluralize } from "@/src/shared/utils/string"


export async function generateMetadata(props: PageProps<"/dashboard/communities/[id]/edit">) : Promise<Metadata> {
    const { id } = await props.params
    const result = await communityService.getCommunity(id)
    return {
        title: generatePageTitle(`Comunidad : ${result.name}`),
        description: result.description
    }
}

export default function CommunityPage(props: PageProps<"/communities/[id]">) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner color="verde" size="lg" />
                </div>
            }
        >
            <CommunityPageContent params={props.params} />
        </Suspense>
    )
}

async function CommunityPageContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const session = await getServerSession()
    const community = await communityService.getCommunityDetails(id, session?.user)

    return (
        <main className="mx-auto min-h-screen max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

            <section className="animate-fade-up overflow-hidden rounded-3xl border border-white/10 bg-[#151522] shadow-2xl shadow-black/30">

                <div className="relative flex h-44 items-start justify-end overflow-hidden bg-linear-to-br from-[#35245B] via-[#252044] to-[#102D40] p-5 sm:h-52 sm:p-7">

                    {/* Formas geométricas */}
                    <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-64 rotate-12 skew-x-12 border-l border-white/10 bg-white/2.5" />

                    <div className="pointer-events-none absolute right-28 -top-20 h-72 w-24 -rotate-12 skew-x-12 border-x border-white/6" />

                    <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-linear-to-r from-violet-400/70 via-cyan-300/30 to-transparent" />

                    {community.permissions && (
                        <CommunityActionsPanel
                            permission={community.permissions}
                            communityId={community.data.id}
                        />
                    )}
                </div>
                <div className="relative px-5 pb-8 sm:px-8">

                    <div className="-mt-16 flex flex-col items-center gap-5 sm:-mt-20 sm:flex-row sm:items-end">

                        <div className="group relative flex size-32 shrink-0 items-center justify-center overflow-hidden rounded-3xl border-4 border-[#151522] bg-linear-to-br from-violet-500/30 to-cyan-500/20 shadow-xl shadow-black/30 ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1 sm:size-40">
                            {community.data.image &&
                                <Image
                                    src={community.data.image}
                                    alt={`Imagen de ${community.data.name}`}
                                    fill
                                    priority
                                    sizes="160px"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            }
                        </div>

                        <div className="min-w-0 flex-1 pb-2 text-center sm:text-left">
                            <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-violet-300">
                                COMUNIDAD
                            </p>

                            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                                {community.data.name}
                            </h1>
                        </div>
                    </div>

                    <div
                        className="animate-fade-up mt-9 border-t border-white/[0.07] pt-6"
                        style={{ animationDelay: "120ms" }}
                    >
                        <div className="max-w-4xl">

                            <p className="text-sm leading-7 text-gray-300 sm:text-base">
                                {community.data.description}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="mt-10 grid grid-cols-1 items-start gap-7 lg:grid-cols-3">

                {/* Eventos */}
                <section
                    className="animate-fade-up space-y-6 lg:col-span-2"
                    style={{ animationDelay: "200ms" }}
                >
                    <div className="flex items-center justify-center gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
                            <CalendarDaysIcon className="size-6 text-cyan-300" />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-white sm:text-2xl">
                                Próximas conexiones
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Descubre los próximos eventos de la comunidad.
                            </p>
                        </div>
                    </div>

                    {/* Estado vacío */}
                    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#1C1B30] via-[#171725] to-[#142331] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-950/20 sm:p-12">

                        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-linear-to-l from-cyan-400/4 to-transparent" />

                        <div className="relative max-w-md">

                            <p className="mt-2 text-xs font-bold tracking-[0.18em] text-cyan-300/80">
                                EVENTOS
                            </p>

                            <h3 className="mt-2 text-2xl font-bold text-white">
                                Algo nuevo está por comenzar.
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-400">
                                Aquí aparecerán los eventos y experiencias organizados por esta comunidad.
                                ¡Vuelve pronto para descubrirlos!
                            </p>
                        </div>
                    </div>
                </section>

                {/* Información lateral */}
                <aside
                    className="animate-fade-up space-y-5"
                    style={{ animationDelay: "280ms" }}
                >
                    <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#151522] transition-all duration-300 hover:border-violet-400/25">

                        <div className="border-b border-white/[0.07] bg-linear-to-r from-violet-500/10 to-transparent px-5 py-5">
                            <div className="flex items-center gap-3">
                                <InformationCircleIcon className="size-6 text-violet-300" />

                                <h2 className="text-base font-bold text-white">
                                    Información
                                </h2>
                            </div>

                            <p className="mt-2 text-xs text-gray-500">
                                Conoce un poco más sobre esta comunidad.
                            </p>
                        </div>

                        <div className="space-y-1 p-3">

                            <div className="group flex items-center gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-white/4">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-pink-400/10">
                                    <UsersIcon className="size-5 text-pink-500" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-gray-200">
                                        Miembros
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        {community.memberCount} {pluralize("Miembro", community.memberCount)}
                                    </p>
                                </div>
                            </div>

                            {/* Separador */}
                            <div className="mx-3 h-px bg-white/5" />

                            <div className="group flex items-center gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-white/4">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                                    <ClockIcon className="size-5 text-cyan-300" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-gray-200">
                                        Fecha de creación
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Información próximamente
                                    </p>
                                </div>
                            </div>

                            <div className="mx-3 h-px bg-white/5" />

                            {/* Administrador */}
                            <div className="group flex items-center gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-white/4">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10">
                                    <UserCircleIcon className="size-5 text-emerald-300" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-gray-200">
                                        Administrador
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Información próximamente
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </aside>
            </div>
        </main>
    )
}
