import clsx from "clsx"
import { InputHTMLAttributes } from "react"

type FormSubmitProps = InputHTMLAttributes<HTMLInputElement> & {
    color?: "azul" | "rosa" | "verde" | "violeta"
}

export default function FormSubmit({ className, disabled, color = "azul", ...props }: FormSubmitProps) {
    const colorMap : Record<string, string> = {
        azul: "from-cyan-400 via-indigo-500 to-violet-500 shadow-cyan-500/20 hover:shadow-cyan-500/40",
        rosa: "from-pink-500 via-fuchsia-500 to-violet-500 shadow-pink-500/20 hover:shadow-pink-500/40",
        verde: "from-emerald-400 via-cyan-400 to-indigo-500 shadow-emerald-500/20 hover:shadow-emerald-500/40",
        violeta: "from-violet-400 via-violet-500 to-pink-500 shadow-violet-500/20 hover:shadow-violet-500/40",
    }

    return (
        <input {...props} type="submit" disabled={disabled} className={clsx("mt-7 inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-linear-to-r px-7 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0", colorMap[color], className)}></input>
    )
}
