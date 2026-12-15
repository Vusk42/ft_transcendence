import { Outlet } from "react-router-dom";

import { Header } from "./Header.tsx";
import { Footer } from "./Footer.tsx";

export function Layout() {
	return (
		<div className="min-h-screen flex flex-col bg-blue02">
			<Header/>
			<main className="flex-1 p-4">
				<Outlet/>
			</main>
			<Footer/>
		</div>
	);
}

export default Layout;
