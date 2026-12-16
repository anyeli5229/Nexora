import { FormError, FormLabel, FormSelect } from "@/src/shared/components/forms";
import { Suspense, use } from "react";
import { SelectCategory } from "../types/events.types";
import { EventInput } from "../schemas/eventSchema";
import { useFormContext } from "react-hook-form";

const response = fetch("/api/categories").then(res => res.json())

function CategoriesOptions() {
    const { register, formState: { errors } } = useFormContext<EventInput>()
    const categories = use<SelectCategory[]>(response)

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

export default function CategoryFormField() {
  return (
    <>
        <Suspense fallback={"Cargando..."}>
            <CategoriesOptions/>
        </Suspense>
    </>
  )
}
