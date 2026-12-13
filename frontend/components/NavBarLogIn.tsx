
export function NavBarLogIn ()
{
	return (
		<nav className="flex flex-col sm:flex-row
				sm:justify-between text-creamy00 bg-blue00
				shadow-xl">
			<a href="/profil" className="p-2">MyProfil</a>
			<a href="/friends" className="p-2">Friends</a>
			<a href="/leaderboard" className="p-2">Leaderboard</a>
		</nav>
	);
}

export default NavBarLogIn;
