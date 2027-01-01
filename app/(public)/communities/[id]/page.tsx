import { communityService } from "@/src/features/communities/services/CommunityService"
import { getServerSession } from "@/src/lib/auth-server"
import Spinner from "@/src/shared/components/ui/Spinner"
import CommunityActionsPanel from "@/src/features/communities/components/CommunityActionsPanel"
import { UsersIcon } from "@heroicons/react/24/outline"
import { cache, Suspense } from "react"
import Image from "next/image"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import UpcomingCommunityEvent from "@/src/features/communities/components/UpcomingCommunityEvent"
import Link from "next/link"

const getCommunityDetailsCached = cache(async (id: string) => {
    const session = await getServerSession()
    const community = await communityService.getCommunityDetails(id, session?.user)
    return community
})


export async function generateMetadata(props: PageProps<"/dashboard/communities/[id]/edit">): Promise<Metadata> {
    const { id } = await props.params
    const result = await getCommunityDetailsCached(id)
    return {
        title: generatePageTitle(`Comunidad : ${result.data.id}`),
        description: result.data.description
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
    const community = await getCommunityDetailsCached(id)

    return (
        <>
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

                                <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                                    {community.data.name}
                                </h1>
                            </div>
                        </div>

                        <div className="animate-fade-up mt-9 border-t border-white/[0.07] pt-6"
                            style={{ animationDelay: "120ms" }}
                        >
                            <p className="max-w-4xl text-sm leading-7 text-gray-300 sm:text-base">
                                {community.data.description}
                            </p>

                            <div className="mt-6 flex flex-wrap items-center justify-between gap-5">

                                <Link
                                    href={`/profiles/${community.data.admin.id}`}
                                    className="group flex min-w-0 items-center gap-3 rounded-xl transition-colors"
                                >
                                    <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-violet-400/30 bg-linear-to-br from-violet-500/30 to-cyan-500/20 transition-all group-hover:border-violet-400/70">
                                        {community.data.admin.image ? (
                                            <Image
                                                src={community.data.admin.image}
                                                alt={`Foto de ${community.data.admin.name}`}
                                                fill
                                                sizes="48px"
                                                className="object-cover transition-transform duration-300 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center">
                                                <span className="text-lg font-bold text-violet-300">
                                                    {community.data.admin.name.charAt(0).toUpperCase()}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-[10px] font-bold tracking-wider text-violet-300">
                                            CREADA POR
                                        </p>

                                        <p className="truncate text-sm font-semibold text-gray-100 transition-colors group-hover:text-violet-300">
                                            {community.data.admin.name}
                                        </p>

                                        {community.data.admin.bio && (
                                            <p className="line-clamp-1 text-xs text-gray-500">
                                                {community.data.admin.bio}
                                            </p>
                                        )}
                                    </div>
                                </Link>

                                <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/2 px-4 py-3 transition-colors hover:border-pink-400/25">
                                    <div className="flex size-10 items-center justify-center rounded-xl bg-pink-400/10">
                                        <UsersIcon className="size-5 text-pink-400" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-gray-200">
                                            Miembros
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            {community.memberCount}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </section>

                <div className="mt-10">
                    <UpcomingCommunityEvent communityId={id} />
                </div>

            </main>
        </>
    )
}
