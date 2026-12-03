import { Suspense } from "react";
import { requireAuth } from "@/src/lib/auth-server";
import { redirect } from "next/navigation";
import Heading from "@/src/shared/components/typography/Heading";

async function DashboardContent() {
    const { isAuth } = await requireAuth();

    if (!isAuth) {
        redirect("/auth/login");
    }

    return (
        <Heading color="violeta" className="text-center">Panel de administración</Heading>
    )
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<p>Cargando dashboard...</p>}>
            <DashboardContent />
        </Suspense>
    )
}