import Link from "next/link"
import { PencilSquareIcon } from "@heroicons/react/24/outline"
import { CommunityPermissions } from "../types/community.types"
import CommunityMembership from "./CommunityMembership"
import { community } from "@/src/db/schemas"

type CommunityActionsPanelProps = {
    permission: CommunityPermissions
    communityId: string
}

export default function CommunityActionsPanel({ permission, communityId }: CommunityActionsPanelProps) {

    return (
        <>
            {permission.canEdit &&
                <Link
                    target="_blank"
                    href={`/dashboard/communities/${communityId}/edit`}
                    className="group inline-flex items-center gap-2 rounded-xl border border-pink-400/25 bg-pink-500/10 px-4 py-2.5 text-sm font-semibold text-pink-200 shadow-sm shadow-pink-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-300/50 hover:bg-pink-500/20 hover:text-white hover:shadow-lg hover:shadow-pink-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#151522] active:translate-y-0"
                >
                    <PencilSquareIcon className="size-5 text-pink-300 transition-transform duration-300 group-hover:scale-110" />

                    <span>Editar comunidad</span>

                </Link>
            }

            {permission.canJoin || permission.canLeave ? (
                <CommunityMembership permission={permission} communityId={communityId}/>
            ) : null}

        </>
    )
}
