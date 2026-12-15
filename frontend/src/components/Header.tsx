import { useLocation } from "react-router-dom";

import { NavBarLogIn } from "./NavBarLogIn.tsx";
import { NavBarLogOut } from "./NavBarLogOut.tsx";

// Temporary: pages reachable without an account show the logged-out navbar.
// To be replaced by the real session state once ACC-1 is done.
const PUBLIC_PATHS = ["/", "/login", "/register", "/privacy", "/terms"];

export function Header() {
	const { pathname } = useLocation();

	return PUBLIC_PATHS.includes(pathname) ? <NavBarLogOut/> : <NavBarLogIn/>;
}

export default Header;
