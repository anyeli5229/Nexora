"use client"

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react"
import { ExclamationTriangleIcon, XMarkIcon } from "@heroicons/react/24/outline"
import { useCommunityStore } from "../stores/community.store"
import DeleteCommunityForm from "./DeleteCommunityForm"

export default function DeleteCommunityModal() {

    const { open, setOpen, community, setCommunity } = useCommunityStore()

    const handleClose = () => {
        setOpen(false)
        setCommunity(null)
    }

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            className="relative z-50"
        >
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity duration-300 data-closed:opacity-0"
            />

            <div className="fixed inset-0 z-10 flex items-center justify-center overflow-y-auto p-4">
                <DialogPanel
                    transition
                    className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#151522] shadow-2xl shadow-black/50 transition-all duration-300 data-closed:translate-y-4 data-closed:scale-95 data-closed:opacity-0"
                >
                    <div className="h-1 w-full bg-linear-to-r from-red-500/60 via-rose-500 to-red-500/60" />

                    <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Cerrar modal"
                        className="absolute right-4 top-5 rounded-lg p-1.5 text-gray-500 transition-colors hover:bg-white/5 hover:text-white"
                    >
                        <XMarkIcon className="size-5" />
                    </button>

                    <div className="p-6 sm:p-7">
                        <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left">
                            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10">
                                <ExclamationTriangleIcon
                                    aria-hidden="true"
                                    className="size-7 text-red-400"
                                />
                            </div>

                            <div className="mt-4 sm:ml-4 sm:mt-1 sm:pr-5">
                                <DialogTitle className="text-lg font-semibold tracking-tight text-[#F4F4F8]">
                                    Eliminar comunidad
                                </DialogTitle>

                                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                                    ¿Estás seguro de que deseas eliminar{" "}
                                    <span className="font-semibold text-white">
                                        {community && community.name}
                                    </span>
                                    ?
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 rounded-xl border border-red-400/10 bg-red-500/5 px-4 py-3">
                            <p className="text-xs leading-relaxed text-red-300/90">
                                Esta acción es permanente. Una vez eliminada,
                                no podrás recuperar esta comunidad.
                            </p>
                        </div>

                        <div className="mt-6">
                            <DeleteCommunityForm />
                        </div>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    )
}
