import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import { Suspense } from "react"

const title = "Perfil: "

export async function generateMetadata(props: PageProps<"/profiles/[id]">): Promise<Metadata> {
    //const { id } = await props.params

    return {
        title: generatePageTitle("Perfil: "),
    }
}


export default function ProfilesPage(props: PageProps<"/profiles/[id]">) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[60vh] items-center justify-center">
                    <Spinner size="lg" color="verde" />
                </div>
            }
        >
            <ProfilesPageContent params={props.params} />
        </Suspense>
    )
}


async function ProfilesPageContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params

    const { session } = await requireAuth()


    return (
        <Heading>Perfil: </Heading>
    )
}