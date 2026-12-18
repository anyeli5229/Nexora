import { Suspense } from "react"
import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import Link from "next/link"
import { redirect } from "next/navigation"
import CreateEvent from "@/src/features/events/components/CreateEvent"
import { communityService } from "@/src/features/communities/services/CommunityService"
import { categoryService } from "@/src/features/events/services/CategoryService"

const title = "Crear evento"

export const metadata: Metadata = {
    title: generatePageTitle(title)
}

export default function CreateEventPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner color="rosa" size="lg" />
                </div>
            }
        >
            <CreateEventContent />
        </Suspense>
    )
}

async function CreateEventContent() {
    const { session } = await requireAuth()

    if (!session) redirect("/auth/login")

    const communitiesPromise = communityService.getUserCommunitiesForAPI(session.user.id)
    const categoriesPromise = categoryService.getAllCategories()

    return (
        <>
            <Heading className="text-center" color="rosa">{title}</Heading>

            <Link
                href="/dashboard/events"
                className="inline-flex items-center gap-2 mt-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-pink-400/40 text-gray-300 hover:text-white text-sm font-medium sm:py-3 px-5 py-2 transition-all duration-300"
            >
                Volver a los eventos
            </Link>

            <CreateEvent
                communitiesPromise={communitiesPromise}
                categoriesPromise={categoriesPromise}
            />
        </>
    )
}
