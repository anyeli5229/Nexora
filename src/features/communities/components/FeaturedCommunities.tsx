import Link from "next/link"
import { UsersIcon } from "@heroicons/react/24/outline"
import { communityService } from "../services/CommunityService"
import CommunityCard from "./CommunityCard"
import { cacheLife } from "next/cache"

async function getFeaturedCommunitiesCached() {
    "use cache"
    cacheLife("minutes")
    return await communityService.getFeaturedCommunities()
}

export default async function FeaturedCommunities() {

    const communities = await getFeaturedCommunitiesCached()

    return (
        <section className="relative overflow-hidden border-t border-white/6 bg-[#0D0D16] px-5 py-20 sm:px-8 lg:py-24">

            <div className="pointer-events-none absolute -left-40 top-20 size-96 rounded-full bg-violet-500/5 blur-3xl" />

            <div className="relative mx-auto max-w-7xl">

                {/* Encabezado */}
                <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <UsersIcon className="size-5 text-violet-300" />
                            <span className="text-xs font-bold tracking-[0.2em] text-violet-300">
                                ENCUENTRA TU ESPACIO
                            </span>
                        </div>

                        <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Comunidades que conectan.
                        </h2>

                        <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400 sm:text-base">
                            Comparte lo que te apasiona, descubre nuevas perspectivas
                            y conecta con personas que tienen intereses similares.
                        </p>
                    </div>

                    <Link
                        href="/communities"
                        className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-violet-300 transition-colors hover:text-violet-200"
                    >
                        Explorar comunidades
                    </Link>
                </div>

                {/* Contenido */}
                <div className="grid gap-6 lg:grid-cols-5">

                    {/* Panel introductorio */}
                    <div className="group relative flex min-h-80 flex-col justify-between overflow-hidden rounded-3xl border border-violet-400/15 bg-linear-to-br from-[#27203E] via-[#19182B] to-[#151522] p-7 transition-all duration-300 hover:border-violet-400/30 sm:p-9 lg:col-span-2">

                        <div className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full border border-violet-300/10 transition-transform duration-700 group-hover:scale-110" />

                        <div className="pointer-events-none absolute -right-8 -top-12 size-52 rounded-full border border-violet-300/10" />

                        <div className="relative">
                            <div className="flex size-12 items-center justify-center rounded-2xl border border-violet-300/20 bg-violet-300/10">
                                <UsersIcon className="size-6 text-violet-300" />
                            </div>

                            <h3 className="mt-7 max-w-md text-2xl font-bold leading-tight text-white sm:text-3xl">
                                Hay personas que comparten tu misma pasión.
                            </h3>

                            <p className="mt-4 max-w-md text-sm leading-7 text-gray-400">
                                Encuentra espacios para conversar, aprender,
                                colaborar y construir experiencias junto a otros.
                            </p>
                        </div>

                        <Link
                            href="/communities"
                            className="relative mt-8 inline-flex w-fit items-center gap-2 rounded-xl border border-violet-300/20 bg-violet-300/10 px-5 py-3 text-sm font-semibold text-violet-200 transition-all hover:border-violet-300/40 hover:bg-violet-300/15"
                        >
                            Encontrar mi comunidad
                        </Link>
                    </div>

                    {/* Comunidades destacadas */}
                    <div className="lg:col-span-3">
                        {communities.length ? (
                            <div className="grid h-full gap-5 sm:grid-cols-2">
                                {communities.map((community) => (
                                    <CommunityCard
                                        key={community.id}
                                        community={community}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="flex min-h-80 flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-[#151522] p-8 text-center">
                                <UsersIcon className="size-10 text-violet-300/60" />

                                <h3 className="mt-5 text-lg font-bold text-white">
                                    Próximamente habrá comunidades
                                </h3>

                                <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
                                    Estamos preparando nuevos espacios para que
                                    encuentres personas con intereses similares.
                                </p>

                                <Link
                                    href="/communities"
                                    className="mt-5 text-sm font-semibold text-violet-300 transition-colors hover:text-violet-200"
                                >
                                    Explorar comunidades
                                </Link>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </section>
    )
}