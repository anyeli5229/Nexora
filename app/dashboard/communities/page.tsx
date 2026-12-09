import DeleteCommunityModal from "@/src/features/communities/components/DeleteCommunityModal"
import MyCommunities from "@/src/features/communities/components/MyCommunities"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"

const title = "Administra tus comunidades"

export const metadata: Metadata = {
    title: generatePageTitle(title)
}

export default function CommunitiesPage() {
    return (

        <>
            <Heading className="text-center">{title}</Heading>

            <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6">
                <Link
                    href="/dashboard/communities/create"
                    className="flex items-center justify-center rounded-xl bg-linear-to-r from-cyan-500 via-indigo-500 to-violet-500 shadow-cyan-500/20 hover:shadow-cyan-500/40 text-white text-sm lg:text-base font-semibold py-3 px-6 transition-all duration-300 hover:shadow-lg  hover:-translate-y-0.5"

                >
                    Crear comunidad
                </Link>

                <Link
                    href="/dashboard/communities/joined"
                    className="flex items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 hover:bg-cyan-500/20 hover:border-cyan-400 text-cyan-500 text-sm lg:text-base font-semibold py-3 px-6 transition-all duration-300 hover:-translate-y-0.5"
                >
                    Comunidades a las que te uniste
                </Link>
            </div>

            <Suspense
                fallback={
                    <div className="flex justify-center py-12">
                        <Spinner color="violeta" size="lg" />
                    </div>
                }
            >
                <MyCommunities />
            </Suspense >

            <DeleteCommunityModal/>

        </>
    )
}
