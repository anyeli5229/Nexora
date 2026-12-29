"use client"

import { UserPlusIcon, XMarkIcon } from "@heroicons/react/24/outline"
import { EventPermissions } from "../types/events.types"
import { useState } from "react"
import { toggleAttendanceAction } from "../actions/attendance-action"
import { eventAttendees } from "@/src/db/schemas"
import toast from "react-hot-toast"

type AttendeesToggleBottonProps = {
    eventId: string
    permissions: EventPermissions
}

export default function AttendeesToggleBotton({ eventId, permissions }: AttendeesToggleBottonProps) {

    const [canConfirm, setCanConfirm] = useState(permissions.canConfirm)
    const [canCancel, setCanCancel] = useState(permissions.canCancel)

    const handleClick = async () => {
        const response = await toggleAttendanceAction(eventId)
        if (!response?.success) {
            toast.error(response?.message ?? "No se pudo actualizar tu asistencia")
            return
        }

        toast.success(response.message)
        setCanConfirm(response.newPermissions.canConfirm)
        setCanCancel(response.newPermissions.canCancel)
    }
    return (
        <div>

            {canConfirm && (
                <button
                    onClick={handleClick}
                    type="button"
                    className="group inline-flex items-center  gap-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 shadow-sm shadow-cyan-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-cyan-500/20 hover:text-white hover:shadow-lg hover:shadow-cyan-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#151522] active:translate-y-0"
                >
                    <UserPlusIcon
                        className="size-5 text-cyan-300 transition-transform duration-300 group-hover:scale-110"
                    />

                    <span>Confirmar asistencia</span>
                </button>
            )}


            {
                canCancel && (
                    <button
                        onClick={handleClick}
                        type="button"
                        className="group inline-flex items-center gap-2 rounded-xl border border-pink-400/25 bg-pink-500/10 px-4 py-2.5 text-sm font-semibold text-red-300 shadow-sm shadow-red-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300/50 hover:bg-red-500/20 hover:text-white hover:shadow-lg hover:shadow-red-950/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#151522] active:translate-y-0"
                    >
                        <XMarkIcon
                            className="size-5 text-red-300 transition-transform duration-300 group-hover:scale-110"
                        />

                        <span>Cancelar asistencia</span>
                    </button>
                )
            }
        </div>
    )
}
