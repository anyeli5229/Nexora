import { LabelHTMLAttributes } from "react";
import clsx from "clsx";

type FormLabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export default function FormLabel({ children, className, ...props}: FormLabelProps) {
  return (
    <label {...props} className={clsx("my-4 block text-sm font-medium tracking-wide text-foreground", "transition-colors duration-200", className)}>
      {children}
    </label>
  )
}