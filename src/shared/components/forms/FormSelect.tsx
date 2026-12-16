import { SelectHTMLAttributes } from "react";

type Props = SelectHTMLAttributes<HTMLSelectElement>;

export function FormSelect({ children, className = "", ...props }: Props) {
  return (
    <select
      {...props}
      className={` w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm text-white outline-none transition-all duration-300 focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50 [&>option]:bg-[#151522] [&>option]:text-white hover:border-pink-400 focus:ring-pink-400/20 ${className}`}
    >
      {children}
    </select>
  )
}