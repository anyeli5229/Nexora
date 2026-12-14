import { pusher } from "@/src/lib/pusher";
import { SelectNotifications } from "../types/notifications.types";

export interface INotificationPublisher {
    notify(notification: SelectNotifications) : Promise<void>
}

class NotificationPusher implements INotificationPublisher {
    async notify(notification: SelectNotifications): Promise<void> {
        await pusher.trigger(
            `notification-channel-${notification.userId}`,
            "new-notification",
            notification
        )
    }
}

export const notificationsPusher = new NotificationPusher()