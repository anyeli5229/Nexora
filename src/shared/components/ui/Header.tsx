import Link from "next/link"
import Logo from "./Logo"
import GuestNavigation from "./GuestNavigation"
import { requireAuth } from "@/src/lib/auth-server"
import UserNavigation from "./UserNavigation"
import { Suspense } from "react"
import { connection } from "next/server"

export default function Header() {
    return (
        <Suspense fallback={<div className="h-20" />}>
            <HeaderContent />
        </Suspense>
    )
}

async function HeaderContent() {
    await connection()

    const { isAuth } = await requireAuth()

    return (
        <header className="border-b border-gray-200">
            <div className="md:flex md:justify-between md:items-center max-w-7xl mx-auto p-5 lg:px-0 lg:mx-15 md:m-0">
                <div className="flex justify-center">
                    <Link href="/">
                        <div className="w-64">
                            <Logo />
                        </div>
                    </Link>
                </div>

                {isAuth ? <UserNavigation /> : <GuestNavigation />}
            </div>
        </header>
    )
}
