import { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement>;

export default function FormToggle(props: Props) {
  return (
    <label className="relative inline-flex shrink-0 cursor-pointer items-center">
      <input
        {...props}
        type="checkbox"
        role="switch"
        className="peer sr-only"
      />

      <span
        className=" relative h-6 w-11 rounded-full bg-gray-700 transition-colors duration-300 peer-checked:bg-pink-500 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pink-400 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform after:duration-300 peer-checked:after:translate-x-5" />
    </label>
  )
}