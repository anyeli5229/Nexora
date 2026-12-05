import { FormInput, FormLabel } from "@/src/shared/components/forms";
import FormTextArea from "@/src/shared/components/forms/FormTextArea";

type CommunityFormProps = {
    color?: "azul" | "rosa" | "verde" | "violeta"
}

export default function CommunityForm({color} : CommunityFormProps) {
  return (
    <>
      <FormLabel htmlFor="name">Nombre de la comunidad</FormLabel>
      <FormInput
        id="name"
        type="text"
        placeholder='Titulo de la comunidad'
        color={color}
      />

      <FormLabel
        htmlFor="description">Descripción de la comunidad</FormLabel>

      <FormTextArea
        id="description"
        placeholder="Cuéntanos de qué trata tu comunidad..."
        color={color}
      />
    </>
  )
}