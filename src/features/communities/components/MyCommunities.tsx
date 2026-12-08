import { requireAuth } from "@/src/lib/auth-server";
import { redirect } from "next/navigation";
import { communityService } from "../services/CommunityService";
import CommunityItem from "./CommunityItem";
import Link from "next/link";

export default async function MyCommunities() {
    const { session } = await requireAuth()

    if (!session) {
        redirect("/auth/login")
    }

    const communities = await communityService.getUserCommunities(
        session.user
    )

    if (!communities.length) {
        return (
            <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-white/10 px-6 py-12 text-center">

                <h3 className="text-lg font-semibold text-[#F4F4F8]">
                    Aún no tienes comunidades
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-400">
                    <Link
                        href="/dashboard/communities/create"
                        className="text-sm text-cyan-400 hover:text-violet-400 transition-colors"
                    >
                        Crea tu mi primera comunidad
                    </Link> y comienza a reunir personas con intereses en común.
                </p>


            </div>
        )
    }

    return (
        <ul className="mt-8 space-y-4">
            {communities.map((community) => (
                <CommunityItem
                    key={community.data.id}
                    community={community}
                />
            ))}
        </ul>
    )
}