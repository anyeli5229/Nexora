import { SelectNotifications } from "../types/notifications.types";
import { INotificationsRepository, notificationsRepository } from "./NotificationsRespository";

class NotificationsService {
    constructor(
        private notificationsRepository: INotificationsRepository
    ) { }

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

export const notificationsService = new NotificationsService(notificationsRepository)