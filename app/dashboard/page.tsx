import { Suspense } from "react";
import { requireAuth } from "@/src/lib/auth-server";
import { redirect } from "next/navigation";
import Heading from "@/src/shared/components/typography/Heading";
import { Metadata } from "next";
import { generatePageTitle } from "@/src/shared/utils/metadata";

const title = "Panel de administración"

export const metadata: Metadata = {
    title: generatePageTitle(title)
}

async function DashboardContent() {
    const { isAuth } = await requireAuth();

    if (!isAuth) {
        redirect("/auth/login");
    }

    return (
        <Heading color="violeta" className="text-center">{title}</Heading>
    )
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<p>Cargando dashboard...</p>}>
            <DashboardContent />
        </Suspense>
    )
}