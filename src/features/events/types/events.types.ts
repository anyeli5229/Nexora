import { category, event, eventAttendees, eventLocations } from "@/src/db/schemas";
import { SelectCommunity } from "../../communities/types/community.types";
import { User } from "better-auth";

export type SelectCategory = typeof category.$inferSelect

export type InsertBasicEvent = typeof event.$inferInsert
export type SelectBasicEvent = typeof event.$inferSelect

export type InsertEventLocation = typeof eventLocations.$inferInsert
export type SelectEventLocation = typeof eventLocations.$inferSelect

export type InsertEvent = InsertBasicEvent & {
    location?: Omit<InsertEventLocation, "eventId" | "id">
}

export type SelectEvent = SelectBasicEvent & {
    location?: SelectEventLocation | null
}

export type FullEvent = SelectBasicEvent & {
    location?: SelectEventLocation | null
    category: SelectCategory
    community: SelectCommunity
    admin: User
}

export type communitiesPromiseType = {
    id: string
    name: string
}

export type categoriesPromiseType = {
    id: string
    slug: string
    name: string
    image: string
}

export type EventPermissions = {
    canConfirm: boolean
    canCancel: boolean
}

export type SelectEventAttendee = typeof eventAttendees.$inferSelect
export type SelectEventAttendeeWithUser =  SelectEventAttendee & {
    user: {
        id: User["id"],
        name: User["name"],
        email: User["email"],
        image: User["image"]
    }
}