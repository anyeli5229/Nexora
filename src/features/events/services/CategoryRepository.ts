import { db } from "@/src/db"
import { SelectCategory } from "../types/events.types"
import { category } from "@/src/db/schemas"
import { eq } from "drizzle-orm"

export interface ICategoryRespository {
    findAll(): Promise<SelectCategory[]>,
    findById(categoryId: string): Promise<SelectCategory>
}

class CategoryRepository implements ICategoryRespository{
    async findAll(): Promise<SelectCategory[]> {
        return await db.select().from(category)
    }

    async findById(categoryId: string): Promise<SelectCategory> {
        const [result] = await db.select().from(category).where(
            eq(category.id, categoryId)
        )

        return result
    }
}

export const categoryRepository = new CategoryRepository()