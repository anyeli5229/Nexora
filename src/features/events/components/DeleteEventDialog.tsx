"use client"

import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react"
import { ExclamationTriangleIcon, TrashIcon, XMarkIcon } from "@heroicons/react/24/outline"
import { useEventStore } from "../store/event.store"
import { deleteEventAction } from "../actions/event-actions"
import toast from "react-hot-toast"
import { redirect } from "next/navigation"


export default function DeleteEventDialog() {

    const { open, setOpen, event, setEvent } = useEventStore()

    if(!event)  return null

    const handleClose = () => {
        setOpen(false)
        setEvent(null)
    }

    const handleClick = async () => {
        const { error, success } = await deleteEventAction(event.id)
        if (error) {
            toast.error(error)
        }
        if (success) {
            toast.success(success)
            handleClose()
            setTimeout(() => {
                redirect("/dashboard/events")
            }, 1000)
        }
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
                                    Eliminar evento
                                </DialogTitle>

                                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                                    ¿Estás seguro de que deseas eliminar{" "}
                                    <span className="font-semibold text-white">
                                        {event && event.title}
                                    </span>
                                    ?
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 rounded-xl border border-red-400/10 bg-red-500/5 px-4 py-3">
                            <p className="text-xs leading-relaxed text-red-300/90">
                                Esta acción es permanente. Una vez eliminado,
                                no podrás recuperar este evento.
                            </p>
                        </div>


                        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => { setOpen(false), setEvent(null) }}
                                className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-gray-300 transition-all duration-200 hover:border-white/20 hover:bg-white/10 hover:text-white"
                            >
                                Cancelar
                            </button>

                            <button
                                type="button"
                                onClick={handleClick}
                                className="flex items-center justify-center gap-2 rounded-xl border border-red-400/20 bg-red-500/15 px-5 py-2.5 text-sm font-semibold text-red-400 transition-all duration-200 hover:border-red-400/40 hover:bg-red-500/25 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-red-400/40 focus:ring-offset-2 focus:ring-offset-[#151522]"
                            >
                                <TrashIcon className="size-4" />
                                Eliminar evento
                            </button>
                        </div>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    )
}
