import { eventAttendeesRepository, IEventAttendeesRepository } from "./EventAttendeesRepository";

class EventAttendeesService {
    constructor(
        private eventAttendeesRepository : IEventAttendeesRepository
    ){}
}

export const eventAttendeesService = new EventAttendeesService(eventAttendeesRepository)