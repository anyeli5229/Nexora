import { Suspense } from 'react'
import Logo from '../ui/Logo'
import Spinner from '../ui/Spinner'
import DashboardNavigation from './DashboardNavigation'

export default function MobileSidebar() {
    return (
        <div className="relative flex min-h-0 grow flex-col overflow-y-auto border-r border-white/10 bg-[#151522] px-6 pb-6">

            <div className="flex h-24 w-full shrink-0 items-center justify-center border-b border-white/10">
                <div className="w-36">
                    <Logo />
                </div>
            </div>

            <div className="flex flex-1 flex-col py-7">
                <Suspense
                    fallback={
                        <div className="flex flex-1 items-center justify-center py-6">
                            <Spinner color="azul" size="sm" />
                        </div>
                    }
                >
                    <DashboardNavigation />
                </Suspense>
            </div>

            <div className="shrink-0 border-t border-white/10 pt-5">
                <p className="text-center text-xs text-gray-500">
                    NEXORA · Tu espacio, tu comunidad
                </p>
            </div>

        </div>
    )
}