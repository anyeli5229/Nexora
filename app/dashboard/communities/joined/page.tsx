import CommunityItem from "@/src/features/communities/components/CommunityItem"
import { membershipService } from "@/src/features/communities/services/MembershipService"
import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import { Suspense } from "react"

const title = "Comunidades a las que te uniste"

export const metadata: Metadata = {
    title: generatePageTitle(title)
}

export default function JoinedCommunitiesPage() {

    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner size="lg" />
                </div>
            }
        >
            <JoinedCommunitiesContent />
        </Suspense>
    )
}

async function JoinedCommunitiesContent() {

    const { session } = await requireAuth()
    if (!session) redirect("/auth/login")

    const communities = await membershipService.getJoinedCommunities(session.user)

    return (

        <>
            <Heading className="text-center">{title}</Heading>

            <Link
                href="/dashboard/communities"
                className="inline-flex items-center gap-2 mt-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-violet-400/40 text-gray-300 hover:text-white text-sm font-medium py-3 px-5 transition-all duration-300"
            >
                Volver a mis comunidades
            </Link>

            {communities.length ? (
                <ul className="mt-8 space-y-4">
                    {communities.map((community) => (
                        <CommunityItem
                            key={community.data.id}
                            community={community}
                        />
                    ))}
                </ul>
            ) : (
                <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-white/10 px-6 py-12 text-center">

                    <h3 className="text-lg font-semibold text-[#F4F4F8]">
                        ¡Tu próxima comunidad te espera!
                    </h3>

                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-400">

                        Todavía no formas parte de ninguna comunidad. Explora tus intereses, encuentra personas afines. {" "}

                        <Link
                            href="/dashboard/communities/create"
                            className="text-sm text-cyan-400 hover:text-violet-400 transition-colors"
                        >
                            Explorar comunidades
                        </Link>
                    </p>


                </div>
            )}

        </>
    )
}
