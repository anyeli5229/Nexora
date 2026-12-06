import { Suspense } from "react";
import { requireAuth } from "@/src/lib/auth-server";
import { redirect } from "next/navigation";
import Heading from "@/src/shared/components/typography/Heading";
import { Metadata } from "next";
import { generatePageTitle } from "@/src/shared/utils/metadata";
import Spinner from "@/src/shared/components/ui/Spinner";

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
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner color="violeta" size="lg" />
                </div>
            }
        >
            <DashboardContent />
        </Suspense>
    )
}