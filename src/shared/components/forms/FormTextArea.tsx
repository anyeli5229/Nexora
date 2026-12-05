import clsx from "clsx";
import { TextareaHTMLAttributes } from "react";

type FormTextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
    color?: "azul" | "rosa" | "verde" | "violeta";
}

export default function FormTextArea({ className, color = "azul", ...props }: FormTextAreaProps) {

    const colorMap = {
        azul: "hover:border-cyan-400 focus:border-cyan-400 focus:ring-cyan-400/20",
        rosa: "hover:border-pink-400 focus:border-pink-400 focus:ring-pink-400/20",
        verde: "hover:border-emerald-400 focus:border-emerald-400 focus:ring-emerald-400/20",
        violeta: "hover:border-violet-400 focus:border-violet-400 focus:ring-violet-400/20",
    }

    return (
        <textarea
            {...props}
            className={clsx(
                "w-full min-h-24 resize-y rounded-lg border border-white/10 bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none transition-colors duration-200 focus:ring-4",
                colorMap[color],
                className
            )}
        />
    )
}