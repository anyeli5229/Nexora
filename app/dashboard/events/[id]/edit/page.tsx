import { communityService } from "@/src/features/communities/services/CommunityService"
import EditEvent from "@/src/features/events/components/EditEvent"
import { categoryService } from "@/src/features/events/services/CategoryService"
import { eventService } from "@/src/features/events/services/EventService"
import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import Link from "next/link"
import { redirect } from "next/navigation"
import { Suspense } from "react"

const title = "Editar evento"

export async function generateMetadata(props: PageProps<"/dashboard/events/[id]/edit">) {
    const { id } = await props.params
    const result = await eventService.getEventById(id)

    return {
        title: generatePageTitle(`${title} - ${result.title}`)
    }
}

export default function EditEventPage(props: PageProps<"/dashboard/events/[id]/edit">) {

    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner size="lg" color="azul" />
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

    const event = await eventService.getEventWithPermissions(id, session.user)
    if(!event.permissions.canEdit) redirect("/dasboard/events")

    const communitiesPromise = communityService.getUserCommunitiesForAPI(session.user.id)
    const categoriesPromise = categoryService.getAllCategories()

    return (
        <>
            <Heading className="text-center">
                {event.data.title}
            </Heading>

            <Link
                href="/dashboard/events"
                className="inline-flex items-center gap-2 mt-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-cyan-400/40 text-gray-300 hover:text-white text-sm font-medium sm:py-3 px-5 py-2 transition-all duration-300"
            >
                Volver a mis eventos
            </Link>

            <EditEvent
                communitiesPromise={communitiesPromise}
                categoriesPromise={categoriesPromise}
                event={event.data}
            />
        </>
    )

}
