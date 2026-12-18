import { FormError, FormLabel, FormSelect } from "@/src/shared/components/forms";
import { Suspense, use } from "react";
import { useFormContext } from "react-hook-form";
import { EventInput } from "../schemas/eventSchema";
import { communitiesPromiseType } from "../types/events.types";

type CommunityOptionsProps = {
    communitiesPromise: Promise<communitiesPromiseType[]>
}

function CommunityOptions({communitiesPromise} : CommunityOptionsProps) {
    const { register, formState: { errors } } = useFormContext<EventInput>()
    const communities = use(communitiesPromise)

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

export default function CommunityFormField({communitiesPromise}: CommunityOptionsProps) {
  return (
    <>
        <Suspense fallback={<p className="text-sm text-gray-400">Cargando comunidades...</p>}>
            <CommunityOptions communitiesPromise={communitiesPromise}/>
        </Suspense>
    </>
  )
}
