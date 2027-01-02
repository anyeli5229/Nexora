
import ChangePasswordForm from "@/src/features/auth/components/ChangePasswordForm"
import Heading from "@/src/shared/components/typography/Heading"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"

const title = "Ajustes y seguridad"

export const metadata: Metadata = {
    title: generatePageTitle(title)
}

export default function SecurityPage() {
    return (
        <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-10">

            <div className="mb-8 border-b border-white/10 pb-6">
                <Heading className="text-center" color="verde">
                    {title}
                </Heading>

                <p className="mt-2 text-center text-sm text-gray-400">
                    Administra tu contraseña y protege el acceso a tu cuenta.
                </p>
            </div>

            <ChangePasswordForm />

        </main>
    )
}
