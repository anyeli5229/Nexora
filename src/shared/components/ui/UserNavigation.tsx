import Link from "next/link";

export default function UserNavigation() {
    return (
        <nav className="flex items-center justify-center gap-3 mt-5 md:mt-0">
            <Link
                href="/dashboard"
                className="rounded-lg px-4 py-2.5 text-sm font-medium text-muted transition-all duration-200 hover:bg-surface hover:text-foreground hover:shadow-md hover:shadow-violet-400"
            >
                Panel de administración
            </Link>
        </nav>
    )
}
