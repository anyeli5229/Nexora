import Image from "next/image"
import Link from "next/link"
import Heading from "@/src/shared/components/typography/Heading"

type CategoryCardProps = {
    category: {
        id: string
        name: string
        image: string
        slug: string
    }
}

export default function CategoryCard({ category }: CategoryCardProps) {
    return (
        <li className="group relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-[#151522] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:shadow-xl hover:shadow-violet-950/20">

            <Link
                href={`/events?category=${category.slug}`}
                className="relative block size-full"
            >

                <Image
                    src={`/${category.image}`}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 flex items-end p-5 sm:p-6">
                    <div className="w-full transition-transform duration-300 group-hover:-translate-y-1">
                        <div className="mb-3 h-1 w-8 rounded-full bg-violet-400 transition-all duration-300 group-hover:w-14" />

                        <p className="mt-2 translate-y-2 text-xs font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            Explorar 
                        </p>
                    </div>
                </div>
            </Link>
        </li>
    )
}