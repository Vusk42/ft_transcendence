import { Link } from "react-router-dom";

export function NavBarLogIn ()
{
	return (
		<nav className="flex flex-col sm:flex-row
				sm:justify-between text-creamy00 bg-blue00
				shadow-xl">
			<Link to="/profil" className="p-2">MyProfil</Link>
			<Link to="/friends" className="p-2">Friends</Link>
			<Link to="/leaderboard" className="p-2">Leaderboard</Link>
		</nav>
	);
}

export default NavBarLogIn;
