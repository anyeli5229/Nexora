import clsx from "clsx";
import { InputHTMLAttributes } from "react";

type FormInputProps = InputHTMLAttributes<HTMLInputElement> & {
  color?: "azul" | "rosa" | "verde" | "violeta";
}

export default function FormInput({ className, color = "azul", ...props} : FormInputProps) {

  const colorMap = {
    azul: "hover:border-cyan-400 focus:border-cyan-400 focus:ring-cyan-400/20",
    rosa: "hover:border-pink-400 focus:border-pink-400 focus:ring-pink-400/20",
    verde: "hover:border-emerald-400 focus:border-emerald-400 focus:ring-emerald-400/20",
    violeta: "hover:border-violet-400 focus:border-violet-400 focus:ring-violet-400/20",
  }

  return (
    <input
      {...props}
      className={clsx(
        "w-full rounded-lg border border-white/10 bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted/70 outline-none transition-colors duration-200 focus:ring-4", colorMap[color], className
      )}
    />
  )
}