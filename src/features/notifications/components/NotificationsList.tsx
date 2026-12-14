"use client"

import { formatCreatedDate } from "@/src/shared/utils/date"
import { SelectNotifications } from "../types/notifications.types"
import { useEffect, useState } from "react"
import { useSession } from "@/src/lib/auth-client"
import Pusher from "pusher-js"

type NotificationsListProps = {
    notifications: SelectNotifications[]
}

export default function NotificationsList({ notifications }: NotificationsListProps) {

    const [unreadNotifications, setUnreadNotifications] = useState(notifications)

        const { data } = useSession()
    
        useEffect(() => {
            const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
                cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!
            })
    
            const id = `notification-channel-${data?.user.id}`
            const channel = pusher.subscribe(id)
            channel.bind("new-notification", (notification: SelectNotifications) => {
                setUnreadNotifications((prev) => [notification, ...prev])
            })
    
            return () => {
                channel.unbind_all()
                channel.unsubscribe()
            }
    
        }, [data])

    return (
        <div>
            {unreadNotifications.length ? (
                <div className="mx-auto mt-8 flex w-full max-w-4xl flex-col gap-3">
                    {unreadNotifications.map((notification) => (
                        <article
                            key={notification.id}
                            className={`group rounded-xl border px-4 py-4 transition-all duration-300 hover:-translate-y-0.5 ${notification.read
                                    ? "border-white/10 bg-[#151522] hover:border-white/20 hover:bg-[#191927]"
                                    : "border-cyan-400/25 bg-cyan-500/10 hover:border-cyan-300/50 hover:bg-cyan-500/15"
                                }`}
                        >
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                                    <span className="font-semibold text-white">
                                        {notification.actorName}
                                    </span>

                                    <span className="text-gray-400">
                                        {notification.message}
                                    </span>

                                    <span className="font-medium text-cyan-300">
                                        {notification.target}
                                    </span>
                                </div>

                                <p className="shrink-0 text-xs text-gray-500">
                                    {formatCreatedDate(notification.createdAt!)}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="mx-auto mt-10 flex max-w-lg flex-col items-center rounded-2xl border border-white/10 bg-[#151522] px-6 py-12 text-center">
                    <h3 className="text-lg font-semibold text-white">
                        Todo está al día
                    </h3>

                    <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
                        Cuando alguien interactúe contigo o haya novedades en tus comunidades,
                        encontrarás las notificaciones aquí.
                    </p>
                </div >
            )
            }
        </div >
    )
}