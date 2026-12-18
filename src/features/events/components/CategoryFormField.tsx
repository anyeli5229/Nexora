import { FormError, FormLabel, FormSelect } from "@/src/shared/components/forms";
import { Suspense, use } from "react";
import { categoriesPromiseType } from "../types/events.types";
import { EventInput } from "../schemas/eventSchema";
import { useFormContext } from "react-hook-form";

type CommunityOptionsProps = {
    categoriesPromise: Promise<categoriesPromiseType[]>
}

function CategoriesOptions({categoriesPromise}: CommunityOptionsProps) {
    const { register, formState: { errors } } = useFormContext<EventInput>()
    const categories = use(categoriesPromise)

  return (
    <>
        <FormLabel color="rosa">Categoría de tu evento</FormLabel>

        <FormSelect
            {...register("categoryId")}
        >
            <option value="">Selecciona una categoría</option>
            {categories.map(category => 
                <option key={category.id} value={category.id}>
                    {category.name}
                </option>
            )}
        </FormSelect>

        {errors.categoryId && <FormError>{errors.categoryId.message}</FormError>}
    </>
  )
}

export default function CategoryFormField({categoriesPromise} : CommunityOptionsProps) {
  return (
    <>
        <Suspense fallback={"Cargando..."}>
            <CategoriesOptions categoriesPromise={categoriesPromise}/>
        </Suspense>
    </>
  )
}
