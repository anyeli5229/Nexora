import { notFound } from "next/navigation";
import { categoryRepository, ICategoryRespository } from "./CategoryRepository";

class CategoryService {
    constructor(
        private categoryRepository: ICategoryRespository
    ){}

    async getAllCategories() {
        const categories = await this.categoryRepository.findAll()
        return categories
    }

    async getCategoryById(categoryId: string) {
        const category = await this.categoryRepository.findById(categoryId)
        if(!category) notFound()
        return category
    }
}

export const categoryService = new CategoryService(categoryRepository)