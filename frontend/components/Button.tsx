import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "v1" | "v2" | "v3";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
	label: string;
	variant?: ButtonVariant;
	navigate?: () => void;
}

const base =
	"rounded-lg px-4 py-2 font-medium transition focus:outline-none focus:ring-2";

const variants: Record<ButtonVariant, string> = {
	v1: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-400 shadow-xl",
	v2: "bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-gray-300",
	v3: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-400",
};

export function Button({
	label,
	variant = "v1",
	navigate,
	className = "",
	...props
}: Props)
{
	return (
		<button
			className={`${base} ${variants[variant]} ${className}`} {...props}
			onClick={navigate}
		>
			{label}
		</button>
	);
}

export default Button;
