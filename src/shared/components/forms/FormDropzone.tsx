import { twMerge } from "tailwind-merge";
import { UploadDropZone } from "../../utils/uploadthing";
import { useState } from "react";
import Image from "next/image";
import { useFormContext } from "react-hook-form";
import { CommunityInput } from "@/src/features/communities/schemas/communitySchema";
import { FormError } from "./FormError";
import { EventInput } from "@/src/features/events/schemas/eventSchema";
import { ProfileInput } from "@/src/features/profile/schemas/profileSchema";


type FormDropzoneProps = {
    color?: "azul" | "rosa" | "verde" | "violeta"
}

export default function FormDropzone({ color = "azul" }: FormDropzoneProps) {

    const { formState: { errors }, setValue, clearErrors, getValues } = useFormContext<CommunityInput | EventInput | ProfileInput>()
    const [uploadedImage, setUploadedImage] = useState<string | null>(null)
    const currentImage = getValues("image") ? getValues("image") : null

    const colorMap = {
        azul: {
            container: "border-cyan-400/40 hover:border-cyan-400 hover:bg-cyan-400/5",
            icon: "text-cyan-400",
            label: "text-cyan-100",
            button: "from-cyan-500 to-blue-500 shadow-cyan-500/20",
        },
        rosa: {
            container: "border-pink-400/40 hover:border-pink-400 hover:bg-pink-400/5",
            icon: "text-pink-400",
            label: "text-pink-100",
            button: "from-pink-500 to-fuchsia-500 shadow-pink-500/20",
        },
        verde: {
            container: "border-emerald-400/40 hover:border-emerald-400 hover:bg-emerald-400/5",
            icon: "text-emerald-400",
            label: "text-emerald-100",
            button: "from-emerald-500 to-teal-500 shadow-emerald-500/20",
        },
        violeta: {
            container: "border-violet-400/40 hover:border-violet-400 hover:bg-violet-400/5",
            icon: "text-violet-400",
            label: "text-violet-100",
            button: "from-fuchsia-500 to-violet-500 shadow-violet-500/20",
        },
    }

    const styles = colorMap[color]

    return (
        <>
            <UploadDropZone
                endpoint="nexoraUploader"
                onClientUploadComplete={(res) => {
                    if (res[0].ufsUrl) {
                        setUploadedImage(res[0].ufsUrl)
                        setValue("image", res[0].ufsUrl)
                        clearErrors("image")
                    }
                }}
                appearance={{
                    container: ({ isDragActive }) =>
                        twMerge(
                            "min-h-64 w-full rounded-2xl border-2 border-dashed bg-[#151522]/70 p-6 transition-all duration-300",
                            styles.container,
                            isDragActive && "border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-500/10"
                        ),

                    uploadIcon: twMerge(
                        "h-10 w-10 transition-colors",
                        styles.icon
                    ),

                    label: twMerge(
                        "text-sm font-medium",
                        styles.label
                    ),

                    allowedContent: "text-xs text-gray-400",

                    button: twMerge(
                        "rounded-xl border-0 bg-gradient-to-r px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.03]",
                        styles.button
                    ),
                }}
                content={{
                    label: "Selecciona o arrastra tu imagen aquí",
                    allowedContent: "(máximo 1 MB)",
                    button: "Seleccionar",
                }}
                config={{
                    cn: twMerge,
                    mode: "auto"
                }}
            />

            {errors.image && <FormError>{errors.image.message}</FormError>}

            {uploadedImage && (
                <>

                    <p className="my-4 block text-sm font-medium tracking-wide text-foreground">Imagen nueva:</p>
                    <Image
                        className="mx-auto"
                        src={uploadedImage}
                        alt="Imagen publicada"
                        width={300}
                        height={200}
                    />
                </>
            )}

            {currentImage && !uploadedImage && (
                <>

                    <p className="my-4 block text-sm font-medium tracking-wide text-foreground">Imagen actual:</p>
                    <Image
                        className="mx-auto"
                        src={currentImage}
                        alt="Imagen publicada"
                        width={300}
                        height={200}
                    />
                </>
            )}
        </>
    )
}