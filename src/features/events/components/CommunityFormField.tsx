import { FormLabel, FormSelect } from "@/src/shared/components/forms";
import { Suspense, use } from "react";

const response = fetch("/api/user/communities").then(res => res.json())

function CommunityOptions() {

    const communities = use<{id:string, name:string}[]>(response)

  return (
    <>
        <FormLabel color="rosa">Comunidad de tu evento</FormLabel>

        <FormSelect>
            <option value="">Selecciona una comunidad</option>
            {communities.map(community => 
                <option key={community.id} value={community.id}>
                    {community.name}
                </option>
            )}
        </FormSelect>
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
