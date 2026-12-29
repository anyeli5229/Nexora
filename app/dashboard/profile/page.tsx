import ProfileForm from "@/src/features/profile/components/ProfileForm"
import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import { redirect } from "next/navigation"
import { Suspense } from "react"

const title = "Administra tu perfil"

export const metadata: Metadata = {
    title: generatePageTitle(title)
}

export default function ProfilePage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner color="verde" size="lg" />
                </div>
            }
        >
            <ProfilePageContent />
        </Suspense>
    )
}

async function ProfilePageContent() {
    const { session } = await requireAuth()
    if (!session) redirect("/auth/login")

    return (
        <>
            <Heading color="verde" className="text-center">{title}</Heading>

            <ProfileForm user={session.user}/>
        </>
    )
}
