import type { InputHTMLAttributes, ReactNode } from "react";

type InputVariant = "v1" | "v2" | "v3";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
	variant?: InputVariant;
	placeholder?: string;
	autoComplete?: string,
	type?: string,
	value?: unknown,
}

const base =
	"";
const variants: Record<InputVariant, string> = {
	v1: "bg-white rounded-lg inset-shadow-sm inset-shadow-gray-500/50 w-full w-full py-2 px-3 text-gray-700 leading-tight",
	v2: "appearance-none bg-white rounded-lg inset-shadow-sm inset-shadow-gray-500/50 w-full w-full py-2 px-3 text-gray-700 leading-tight",
	v3: "",
};

export function Input({
	variant = "v1",
	className = "",
	placeholder = "",
	autoComplete = "",
	type = "text",
	value = "",
	...props
}: Props)
{
	return (
		<>
		<input
			className={`${base} ${variants[variant]} ${className}`} {...props}
			placeholder={`${placeholder}`}
			autoComplete={`${autoComplete}`}
			id={`${autoComplete}`}
			type={`${type}`}
			value={`${value}`}
		/>

	</>
	);
}

export default Input;
