import { Suspense } from "react";
import { communityService } from "@/src/features/communities/services/CommunityService";
import Heading from "@/src/shared/components/typography/Heading";
import Spinner from "@/src/shared/components/ui/Spinner";
import { generatePageTitle } from "@/src/shared/utils/metadata";
import { Metadata } from "next";
import { requireAuth } from "@/src/lib/auth-server";
import { redirect } from "next/navigation";
import EditCommunity from "@/src/features/communities/components/EditCommunity";
import Link from "next/link";

const title = "Editar comunidad"

export async function generateMetadata(props: PageProps<"/dashboard/communities/[id]/edit">) : Promise<Metadata> {
    const { id } = await props.params
    const result = await communityService.getCommunity(id)
    return {
        title: generatePageTitle(`${title} : ${result.name}`),
        description: result.description
    }
}

export default function EditCommunityPage(props: PageProps<"/dashboard/communities/[id]/edit">) {

    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner color="rosa" size="lg" />
                </div>
            }
        >
            <EditCommunityContent params={props.params} />
        </Suspense>
    );
}

async function EditCommunityContent({ params }: { params: Promise<{ id: string }> }) {

    const { session } = await requireAuth()
    if (!session) redirect("/auth/login")

    const { id } = await params
    const community = await communityService.getCommunityDetails(id, session.user)
    if (!community.permissions?.canEdit) redirect("/dashboard/communities")

    return (
        <>
            <Heading color="rosa" className="text-center">
                {title} {" : "} {community.data.name}
            </Heading>

            <Link
                href="/dashboard/communities"
                className="inline-flex items-center gap-2 mt-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-pink-400/40 text-gray-300 hover:text-white text-sm font-medium sm:py-3 px-5 py-2 transition-all duration-300"
            >
                Volver a mis comunidades
            </Link>

            <EditCommunity community={community.data} />
        </>
    )
}