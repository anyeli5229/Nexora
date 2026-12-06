import clsx from "clsx";

type SpinnerProps = {
    color?: "azul" | "rosa" | "verde" | "violeta"
    size?: "sm" | "md" | "lg"
    className?: string
}

export default function Spinner({ color = "violeta", size = "md", className }: SpinnerProps) {

    const colorMap = {
        azul: "border-cyan-400",
        rosa: "border-pink-400",
        verde: "border-emerald-400",
        violeta: "border-violet-400",
    }

    const sizeMap = {
        sm: "h-4 w-4 border-2",
        md: "h-8 w-8 border-[3px]",
        lg: "h-12 w-12 border-4",
    }

    return (
        <div
            role="status"
            aria-label="Cargando"
            className={clsx("animate-spin rounded-full border-solid border-r-transparent border-b-transparent", colorMap[color], sizeMap[size], className)}
        />
    )
}