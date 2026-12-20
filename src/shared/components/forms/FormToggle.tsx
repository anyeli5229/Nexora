import { InputHTMLAttributes } from "react";

type FormToggleColor = "rosa" | "azul" | "verde" | "violeta"
type Props = InputHTMLAttributes<HTMLInputElement> & {
    color?: FormToggleColor
}

const colorStyles: Record<FormToggleColor, string> = {
    rosa: "peer-checked:bg-pink-500 peer-focus-visible:outline-pink-400",
    azul: "peer-checked:bg-blue-500 peer-focus-visible:outline-blue-400",
    verde: "peer-checked:bg-emerald-500 peer-focus-visible:outline-emerald-400",
    violeta: "peer-checked:bg-violet-500 peer-focus-visible:outline-violet-400",
}

export function FormToggle({ color = "azul", ...props }: Props) {
    return (
        <label className="relative inline-flex shrink-0 cursor-pointer items-center">
            <input
                {...props}
                type="checkbox"
                role="switch"
                className="peer sr-only"
            />

            <span
                className={` relative h-6 w-11 rounded-full bg-gray-700 transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:duration-300 peer-checked:after:translate-x-5 ${colorStyles[color]} `}
            />
        </label>
    )
}