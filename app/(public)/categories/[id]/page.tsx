import CategoryEvents from "@/src/features/events/components/CategoryEvents";
import { categoryService } from "@/src/features/events/services/CategoryService";
import Spinner from "@/src/shared/components/ui/Spinner";
import { generatePageTitle } from "@/src/shared/utils/metadata";
import { Metadata } from "next";
import { cache, Suspense } from "react";

const getCategoryByIdCached = cache(async (id: string) => {
  return await categoryService.getCategoryById(id)
})

export async function generateMetadata(props: PageProps<"/categories/[id]">): Promise<Metadata> {
  const { id } = await props.params
  const category = await getCategoryByIdCached(id)

  return {
    title: generatePageTitle(`Categoría: ${category.name}`)
  }
}

export default function CategoryPage(props: PageProps<"/categories/[id]">) {

  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center">
          <Spinner color="violeta" size="lg" />
        </div>
      }
    >
      <CategoryPageContent params={props.params} />
    </Suspense>
  )
}

async function CategoryPageContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const category = await getCategoryByIdCached(id)

  return (
    <main className="max-w-7xl mx-auto px-5 py-10">

      <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#30204D] via-[#1D1B35] to-[#101D2C] px-6 py-12 sm:px-10 sm:py-16">

        {/* Decoración del fondo */}
        <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-pink-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />

        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-pink-400/20 bg-pink-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-pink-300">
            Explora por categoría
          </span>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {category.name}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
            Descubre eventos, conoce personas y encuentra nuevas experiencias
            relacionadas con esta categoría.
          </p>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-pink-400/50 to-transparent" />
      </section>

      <section className="mt-12 text-center">
        <div className="mb-7">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Eventos de esta categoría
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Encuentra tu próximo evento y participa.
          </p>
        </div>

        <CategoryEvents categoryId={category.id} />
      </section>
    </main>
  )
}
