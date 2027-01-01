
import { db } from "@/src/db"
import { User } from "../../auth/types/auth.types"
import { users } from "@/src/db/schemas"
import { eq } from "drizzle-orm"
import { FullProfile } from "../types/profile.types"
import { format } from "date-fns"

export interface IProfileRepository {
    findById(userId: string): Promise<User>
    findProfileMetadataById(userId: string): Promise<{ name: string, image: string | null} | undefined>
    findFullProfileById(userId: string): Promise<FullProfile | undefined>
}

class ProfileRepository implements IProfileRepository {
    async findById(userId: string): Promise<User> {
        const [result] = await db.select().from(users).where(eq(users.id, userId)).limit(1)
        return result
    }

    async findProfileMetadataById(userId: string) {
        const result = await db.query.users.findFirst({
            where: {
                id: userId
            },
            columns: {
                name: true,
                image: true
            }
        })

        return result
    }

    async findFullProfileById(userId: string): Promise<FullProfile | undefined> {
        const today = format(new Date(), "yyyy-MM-dd")

        const result = await db.query.users.findFirst({
            where: {
                id: userId
            },
            with: {
                communities: {
                    limit: 3
                },
                events: {
                    limit: 3,
                    where: {
                        date: {
                            gte: today
                        }
                    },
                    orderBy: {
                        date: "asc"
                    }
                }
            }
        })

        return result
    }
}

export const profileRepository = new ProfileRepository()