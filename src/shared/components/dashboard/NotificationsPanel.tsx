"use client"

import { SelectNotifications } from "@/src/features/notifications/types/notifications.types"
import { useSession } from "@/src/lib/auth-client"
import { BellIcon } from "@heroicons/react/24/outline"
import Link from "next/link"
import Pusher from "pusher-js"
import { Suspense, use, useEffect, useState } from "react"

type NotificationsPanelProps = {
    notificationsPromise: Promise<number>
    userId: string | null
}

function NotificationCount({ notificationsPromise }: NotificationsPanelProps) {
    const unreadNotifications : number = use(notificationsPromise)
    const [totalNotifications, setTotalNotifications] = useState(unreadNotifications)

    const { data } = useSession()

    useEffect(() => {
        const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
            cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!
        })

        const id = `notification-channel-${data?.user.id}`
        const channel = pusher.subscribe(id)
        channel.bind("new-notification", () => {
            setTotalNotifications((prev) => prev + 1)
        })

        return () => {
            channel.unbind_all()
            channel.unsubscribe()
        }

    }, [data])

    return (
        <Link
            href={"/dashboard/notifications"}
            aria-label={`Notificaciones: ${totalNotifications} sin leer`}
            className="relative rounded-xl border border-white/10 bg-[#151522] p-2 text-gray-400 transition hover:border-violet-500/40 hover:bg-white/5 hover:text-white"
        >
            <BellIcon className="size-5" />

            {totalNotifications > 0 && (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-violet-500 text-[10px] font-bold text-white ring-2 ring-[#09090F]">
                    {totalNotifications}
                </span>
            )}
        </Link>
    )
}

export default function NotificationsPanel({ notificationsPromise, userId }: NotificationsPanelProps) {
    return (
        <Suspense
            fallback={
                <div className="rounded-xl border border-white/10 bg-[#151522] p-2">
                    <BellIcon className="size-5 text-gray-400" />
                </div>
            }
        >
            <NotificationCount notificationsPromise={notificationsPromise} userId={userId}/>
        </Suspense>
    )
}