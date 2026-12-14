import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"

const title = "Administra tus eventos"

export const metadata: Metadata = {
    title: generatePageTitle(title)
}

export default function EventsPage() {
    return (

        <>
            <Heading className="text-center" color="rosa">{title}</Heading>

            <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6">
                <Link
                    href="/dashboard/events/create"
                    className="flex items-center justify-center rounded-xl bg-linear-to-r from-pink-400 via-fuchsia-500 to-violet-500 shadow-pink-500/20 hover:shadow-pink-500/40 text-white text-sm lg:text-base font-semibold py-3 px-6 transition-all duration-300 hover:shadow-lg  hover:-translate-y-0.5"

                >
                    Crear evento
                </Link>

                <Link
                    href="/dashboard/communities/joined"
                    className="flex items-center justify-center rounded-xl border border-pink-500/30 bg-pink-500/10 hover:bg-pink-500/20 hover:border-pink-400 text-pink-500 text-sm lg:text-base font-semibold py-3 px-6 transition-all duration-300 hover:-translate-y-0.5"
                >
                    Eventos a los que te uniste
                </Link>
            </div>

            <Suspense
                fallback={
                    <div className="flex justify-center py-12">
                        <Spinner color="rosa" size="lg" />
                    </div>
                }
            >
                
            </Suspense >


        </>
    )
}
