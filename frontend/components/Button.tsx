import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	label: string;
	variant?: ButtonVariant;
	children: ReactNode;
	navigate?: () => void;
}

const base =
	"rounded-lg px-4 py-2 font-medium transition focus:outline-none focus:ring-2";

const variants: Record<ButtonVariant, string> = {
	primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-400",
	secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-gray-300",
	danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-400",
};

export function Button({
	label,
	variant = "primary",
	children,
	navigate,
	className = "",
	...props
}: ButtonProps)
{
	return (
		<button className={`${base} ${variants[variant]} ${className}`} {...props} onClick={navigate}>
			{label}
		</button>
	);
}
