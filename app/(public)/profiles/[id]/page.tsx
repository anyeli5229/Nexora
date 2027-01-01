import CommunityCard from "@/src/features/communities/components/CommunityCard"
import EventCard from "@/src/features/events/components/EventCard"
import { profileService } from "@/src/features/profile/services/ProfileService"
import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { CalendarDaysIcon, UsersIcon, UserCircleIcon } from "@heroicons/react/24/outline"
import { Metadata } from "next"
import Image from "next/image"
import { notFound, redirect } from "next/navigation"
import { connection } from "next/server"
import { cache, Suspense } from "react"

const getProfileDetailsCached = cache(async (id: string) => {
    return profileService.getProfileDetails(id)
})

const getProfileMetadataCached = cache(async (id: string) => {
    return profileService.getProfileMetadata(id)
})

export async function generateMetadata( props: PageProps<"/profiles/[id]"> ): Promise<Metadata> {
    const { id } = await props.params
    const profile = await getProfileMetadataCached(id)

    return {
        title: generatePageTitle(`Perfil: ${profile?.name ?? "Usuario"}`),
        openGraph: {
            images: [
                {
                    url: profile?.image ?? `${process.env.APP_URL}/default.jpg`,
                    width: 1000,
                    height: 600,
                    alt: `Imagen de perfil: ${profile?.name ?? "Usuario"}`
                }
            ],
            locale: "es_ES",
            type: "website"
        }
    }
}

export default function ProfilesPage(props: PageProps<"/profiles/[id]">) {
    return (
        <>
            <Suspense
                fallback={
                    <div className="flex min-h-[60vh] items-center justify-center">
                        <Spinner size="lg" color="verde" />
                    </div>
                }
            >
                <ProfilesPageContent params={props.params} />
            </Suspense>
        </>
    )
}

async function ProfilesPageContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    await connection()

    const { session } = await requireAuth()

    if (!session) redirect("/auth/login")

    const profile = await getProfileDetailsCached(id)

    if (!profile) notFound()

    return (
        <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">

            <section className="animate-fade-up overflow-hidden rounded-3xl border border-white/10 bg-[#151522] shadow-2xl shadow-black/20">

                <div className="relative h-36 overflow-hidden bg-linear-to-br from-[#35245B] via-[#252044] to-[#102D40] sm:h-48">

                    <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-64 rotate-12 skew-x-12 border-l border-white/10 bg-white/2.5" />

                    <div className="pointer-events-none absolute right-28 -top-20 h-72 w-24 -rotate-12 skew-x-12 border-x border-white/6" />

                    <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-linear-to-r from-violet-400/70 via-cyan-300/30 to-transparent" />

                    <div className="absolute right-5 top-5 sm:right-7 sm:top-7">
                        <span className="rounded-lg border border-white/10 bg-black/20 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-violet-200 backdrop-blur-md">
                            NEXORA PROFILE
                        </span>
                    </div>

                </div>

                <div className="relative px-5 pb-7 sm:px-8 sm:pb-9">

                    <div className="-mt-16 flex flex-col items-center gap-5 sm:-mt-20 sm:flex-row sm:items-end">

                        <div className="relative size-32 shrink-0 overflow-hidden rounded-full border-[5px] border-[#151522] bg-linear-to-br from-violet-500/30 to-cyan-500/20 shadow-xl shadow-black/30 ring-1 ring-white/10 sm:size-40">

                            <Image
                                src={profile.image ?? "/default.jpg"}
                                alt={`Foto de ${profile.name}`}
                                fill
                                priority
                                sizes="160px"
                                className="object-cover"
                            />

                        </div>

                        <div className="min-w-0 flex-1 pb-2 text-center sm:text-left">

                            <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-violet-300">
                                PERFIL DE USUARIO
                            </p>

                            <Heading
                                level={2}
                                className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl"
                            >
                                {profile.name}
                            </Heading>

                        </div>

                    </div>

                    <div
                        className="animate-fade-up mt-8 border-t border-white/[0.07] pt-6"
                        style={{ animationDelay: "120ms" }}
                    >

                        <div className="flex items-start gap-3">

                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-400/10">
                                <UserCircleIcon className="size-5 text-violet-300" />
                            </div>

                            <div className="min-w-0">
                                <h2 className="text-sm font-semibold text-gray-200">
                                    Sobre mí
                                </h2>

                                <p className="mt-2 text-sm leading-7 text-gray-400 sm:text-base">
                                    {profile.bio || "Este usuario todavía no ha agregado una descripción."}
                                </p>
                            </div>

                        </div>

                    </div>

                    <div className="mt-7 grid grid-cols-2 gap-3">

                        <div className="flex items-center gap-3 rounded-2xl border border-cyan-400/10 bg-cyan-400/5 p-4 transition-colors hover:border-cyan-400/25">

                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10">
                                <UsersIcon className="size-5 text-cyan-300" />
                            </div>

                            <div className="min-w-0">
                                <p className="text-xl font-bold text-white">
                                    {profile.communities.length}
                                </p>
                                <p className="text-xs text-gray-500">
                                    Comunidades
                                </p>
                            </div>

                        </div>

                        <div className="flex items-center gap-3 rounded-2xl border border-pink-400/10 bg-pink-400/5 p-4 transition-colors hover:border-pink-400/25">

                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-pink-400/10">
                                <CalendarDaysIcon className="size-5 text-pink-300" />
                            </div>

                            <div className="min-w-0">
                                <p className="text-xl font-bold text-white">
                                    {profile.events.length}
                                </p>
                                <p className="text-xs text-gray-500">
                                    Eventos
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {profile.communities.length && (
                <section
                    className="animate-fade-up space-y-6"
                    style={{ animationDelay: "200ms" }}
                >

                    <div className="flex items-center justify-center gap-3">

                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                            <UsersIcon className="size-5 text-cyan-300" />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-white sm:text-2xl">
                                Comunidades
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Comunidades a las que pertenece.
                            </p>
                        </div>

                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {profile.communities.map((community) => (
                            <CommunityCard
                                key={community.id}
                                community={community}
                            />
                        ))}
                    </div>

                </section>
            )}

            {profile.events.length && (
                <section
                    className="animate-fade-up space-y-6"
                    style={{ animationDelay: "280ms" }}
                >

                    <div className="flex items-center justify-center gap-3">

                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-pink-400/20 bg-pink-400/10">
                            <CalendarDaysIcon className="size-5 text-pink-300" />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-white sm:text-2xl">
                                Eventos
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Eventos organizados por este usuario.
                            </p>
                        </div>

                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {profile.events.map((event) => (
                            <EventCard
                                key={event.id}
                                event={event}
                            />
                        ))}
                    </div>

                </section>
            )}

            {profile.communities.length === 0 && profile.events.length === 0 && (
                <div className="rounded-2xl border border-white/10 bg-[#151522] px-6 py-12 text-center">

                    <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-violet-400/10">
                        <UserCircleIcon className="size-7 text-violet-300" />
                    </div>

                    <h2 className="mt-4 font-semibold text-white">
                        Todavía no hay actividad
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Este usuario aún no tiene comunidades ni eventos para mostrar.
                    </p>

                </div>
            )}

        </main>
    )
}
