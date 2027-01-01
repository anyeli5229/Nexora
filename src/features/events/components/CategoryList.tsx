import Spinner from "@/src/shared/components/ui/Spinner"
import { Suspense } from "react"
import Link from "next/link"
import { ArrowRightIcon, Squares2X2Icon } from "@heroicons/react/24/outline"

import { categoryService } from "../services/CategoryService"
import CategoryCard from "./CategoryCard"

export default function CategoryList() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center bg-[#09090F]">
                    <Spinner color="rosa" size="lg" />
                </div>
            }
        >
            <CategoryListContent />
        </Suspense>
    )
}

async function CategoryListContent() {
    const categories = await categoryService.getAllCategories()

    return (
        <section className="relative overflow-hidden border-t border-white/6 bg-[#09090F] px-5 py-20 sm:px-8 lg:py-24">

            <div className="pointer-events-none absolute -left-40 top-20 size-96 rounded-full bg-pink-500/5 blur-3xl" />

            <div className="relative mx-auto max-w-7xl">

                <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <div className="mb-3 flex items-center gap-2">
                            <Squares2X2Icon className="size-5 text-pink-300" />

                            <span className="text-xs font-bold tracking-[0.2em] text-pink-300">
                                EXPLORA TUS INTERESES
                            </span>
                        </div>

                        <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Encuentra lo que te apasiona.
                        </h2>

                        <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400 sm:text-base">
                            Explora diferentes categorías y descubre eventos
                            relacionados con tus intereses.
                        </p>
                    </div>
                </div>
                
                {categories.length  ? (
                    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {categories.map((category) => (
                            <CategoryCard
                                key={category.id}
                                category={category}
                            />
                        ))}
                    </ul>
                ) : (
                    <div className="rounded-3xl border border-white/10 bg-[#151522] px-6 py-14 text-center">
                        <Squares2X2Icon className="mx-auto size-10 text-pink-300/60" />

                        <h3 className="mt-5 text-lg font-semibold text-white">
                            Próximamente habrá categorías
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                            Estamos preparando nuevas formas de descubrir eventos.
                        </p>
                    </div>
                )}

            </div>
        </section>
    )
}