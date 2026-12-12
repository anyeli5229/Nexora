"use client"

import { UserPlusIcon, XMarkIcon } from "@heroicons/react/24/outline"
import { CommunityPermissions } from "../types/community.types"
import { useState } from "react"
import { toggleMembershipAction } from "../actions/membership-action"
import toast from "react-hot-toast"


type CommunityMembershipProps = {
    permission: CommunityPermissions
    communityId: string
}

export default function CommunityMembership({ permission, communityId }: CommunityMembershipProps) {

    const [canJoin, setCanJoin] = useState(permission.canJoin)
    const [canLeave, setCanLeave] = useState(permission.canLeave)

    const handleClick = async () => {
        const response = await toggleMembershipAction(communityId)
        if(response?.success) {
            toast.success(response.message)
            setCanJoin(response.newPermissions.canJoin)
            setCanLeave(response.newPermissions.canLeave)
        }
    }
    return (
        <div className="flex flex-wrap items-center gap-3">

            {canJoin && (
                <button
                    onClick={handleClick}
                    type="button"
                    className="group inline-flex items-center gap-2 rounded-xl border border-pink-400/25 bg-pink-500/10 px-4 py-2.5 text-sm font-semibold text-pink-200 shadow-sm shadow-pink-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-300/50 hover:bg-pink-500/20 hover:text-white hover:shadow-lg hover:shadow-pink-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#151522] active:translate-y-0"
                >
                    <UserPlusIcon
                        className="size-5 text-pink-300 transition-transform duration-300 group-hover:scale-110"
                    />

                    <span>Unirme a la comunidad</span>
                </button>
            )}


            {canLeave && (
                <button
                    onClick={handleClick}
                    type="button"
                    className="group inline-flex items-center gap-2 rounded-xl border border-pink-400/25 bg-pink-500/10 px-4 py-2.5 text-sm font-semibold text-red-300 shadow-sm shadow-red-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300/50 hover:bg-red-500/20 hover:text-white hover:shadow-lg hover:shadow-red-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#151522] active:translate-y-0"
                >
                    <XMarkIcon
                        className="size-5 text-red-300 transition-transform duration-300 group-hover:scale-110"
                    />

                    <span>Abandonar comunidad</span>
                </button>
            )}
            

        </div>
    )
}
