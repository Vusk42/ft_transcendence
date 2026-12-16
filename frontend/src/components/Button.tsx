import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "v1" | "v2" | "v3";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
	label: string;
	variant?: ButtonVariant;
}

const base =
	"rounded-full px-10 py-4 text-lg font-medium font-v00 transition focus:outline-none focus:ring-2 shadow-[4px_4px_8px_#c3cddf,-4px_-4px_8px_#ffffff] transition-colors duration-200 active:bg-blue-600 active:text-white hover:bg-blue03 hover:text-white";

const variants: Record<ButtonVariant, string> = {
	v1: "bg-blue02 text-blue-600",
	v2: "",
	v3: "",
};

export function Button({
	label,
	variant = "v1",
	className = "",
	type = "button",
	...props
}: Props)
{
	return (
		<button
			type={type}
			className={`${base} ${variants[variant]} ${className}`} {...props}
		>
			{label}
		</button>
	);
}

export default Button;
