import { Suspense } from "react"
import { requireAuth } from "@/src/lib/auth-server"
import CreateCommunity from "@/src/features/communities/components/CreateCommunity"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"

const title = "Crear comunidad"

export const metadata: Metadata = {
    title: generatePageTitle(title)
}

export default function CreateCommunityPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner color="violeta" size="lg" />
                </div>
            }
        >
            <CreateCommunityContent />
        </Suspense>
    )
}

async function CreateCommunityContent() {
    const { session } = await requireAuth()

    if (!session) redirect("/auth/login")

    return (
        <>
            <Heading className="text-center">{title}</Heading>

            <Link
                href="/dashboard/communities"
                className="inline-flex items-center gap-2 mt-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-violet-400/40 text-gray-300 hover:text-white text-sm font-medium sm:py-3 px-5 py-2 transition-all duration-300"
            >
                Volver a mis comunidades
            </Link>

            <CreateCommunity />
        </>
    )
}
