import { Link } from "react-router-dom";

export function NavBarLogIn ()
{
	return (
		<nav className="bg-blue03 w-full shadow-xl text-center text-white">
		<div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
			<a className="flex items-center space-x-3 rtl:space-x-reverse">
				<img src="../../public/faviconwhite.png" />
				<span className="self-center text-xl text-heading font-semibold whitespace-nowrap">Tic tac toe 2.0</span>
			</a>
			<button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-default" aria-expanded="false">
				<span className="sr-only">Open main menu</span>
			</button>
			<div className="hidden w-full md:block md:w-auto" id="navbar-default">
			<ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
				<Link to="/profil" className="p-2">MyProfil</Link>
				<Link to="/friends" className="p-2">Friends</Link>
				<Link to="/leaderboard" className="p-2">Leaderboard</Link>
			</ul>
			</div>
		</div>
		</nav>
	);
}

export default NavBarLogIn;
