import type { ReactNode } from "react";

export function Body ({children} : { children: ReactNode })
{
	return (
		<div className="bg-blue02 h-screen" >{children}</div>
	);
}

export default Body;
