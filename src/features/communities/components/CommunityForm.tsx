import { FormError, FormInput, FormLabel } from "@/src/shared/components/forms";
import FormTextArea from "@/src/shared/components/forms/FormTextArea";
import { useFormContext } from "react-hook-form";
import { CommunityInput } from "../schemas/communitySchema";
import FormDropzone from "@/src/shared/components/forms/FormDropzone";

type CommunityFormProps = {
  color?: "azul" | "rosa" | "verde" | "violeta"
}

export default function CommunityForm({ color }: CommunityFormProps) {

  const { register, formState: { errors } } = useFormContext<CommunityInput>()

  return (
    <>
      <FormLabel htmlFor="name">Nombre de la comunidad</FormLabel>
      <FormInput
        id="name"
        type="text"
        placeholder='Titulo de la comunidad'
        color={color}
        {...register("name")}
      />

      {errors.name && <FormError>{errors.name.message}</FormError>}

      <FormLabel>Imagen de la cominudad</FormLabel>
      <FormDropzone color={color}/>


      <FormLabel
        htmlFor="description">Descripción de la comunidad</FormLabel>

      <FormTextArea
        id="description"
        placeholder="Cuéntanos de qué trata tu comunidad..."
        color={color}
        {...register("description")}
      />

      {errors.description && <FormError>{errors.description.message}</FormError>}
    </>
  )
}