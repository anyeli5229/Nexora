import { InsertNotifications, SelectNotifications } from "../types/notifications.types";
import { INotificationPublisher, notificationsPusher } from "./NotificationPusher";
import { INotificationsRepository, notificationsRepository } from "./NotificationsRespository";

export interface INotificationsService {
    createAndNotify(data: InsertNotifications) : Promise<void>
    getUnreadCount(userId: string): Promise<number>
    getUserNotifications(userId: string): Promise<SelectNotifications[]>
    clearNotifications(userId: string): Promise<void>
}

class NotificationsService implements INotificationsService {
    constructor(
        private notificationsRepository: INotificationsRepository,
        private notificationsPusher: INotificationPublisher,
    ) {}

    async createAndNotify(data: InsertNotifications){
        const notification = await this.notificationsRepository.create(data)
        await this.notificationsPusher.notify(notification)
    }

    async getUnreadCount(userId: string): Promise<number> {
        return await this.notificationsRepository.getUnreadCount(userId)
    }
    
    async getUserNotifications(userId: string): Promise<SelectNotifications[]> {
        return await this.notificationsRepository.findByUser(userId)
    }

    async clearNotifications(userId: string): Promise<void> {
        await this.notificationsRepository.delete(userId)
    }
}

export const notificationsService = new NotificationsService(notificationsRepository, notificationsPusher)