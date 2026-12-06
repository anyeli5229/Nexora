import z from "zod";

export const CommunitySchema = z.object({
  name: z.string()
          .min(3, {error: 'El nombre de tu comunidad es obligatorio'}),
  description: z.string()
          .min(10, {error: 'Añade un descripción a tu comunidad'}),
  image: z.url({
        protocol: /^https?$/,
        hostname: z.regexes.domain,
        error: "La imagen es obligatoria"
  })      
})

export type CommunityInput = z.infer<typeof CommunitySchema>