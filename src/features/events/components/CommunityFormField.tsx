import { FormError, FormLabel, FormSelect } from "@/src/shared/components/forms";
import { Suspense, use } from "react";
import { useFormContext } from "react-hook-form";
import { EventInput } from "../schemas/eventSchema";

const response = fetch("/api/user/communities").then(res => res.json())

function CommunityOptions() {
    const { register, formState: { errors } } = useFormContext<EventInput>()
    const communities = use<{id:string, name:string}[]>(response)

  return (
    <>
        <FormLabel color="rosa">Comunidad de tu evento</FormLabel>

        <FormSelect
            {...register("communityId")}
        >
            <option value="">Selecciona una comunidad</option>
            {communities.map(community => 
                <option key={community.id} value={community.id}>
                    {community.name}
                </option>
            )}
        </FormSelect>

        {errors.communityId && <FormError>{errors.communityId.message}</FormError>}
    </>
  )
}

export default function CommunityFormField() {
  return (
    <>
        <Suspense fallback={"Cargando..."}>
            <CommunityOptions/>
        </Suspense>
    </>
  )
}
