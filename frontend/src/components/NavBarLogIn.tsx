import { Link } from "react-router-dom";

export function NavBarLogIn ()
{
	return (
		// <nav className="flex flex-col sm:flex-row
		// 		sm:justify-between text-white bg-blue03
		// 		shadow-xl text-xl font-v00">
		// <Link to="/profil" className="p-2">MyProfil</Link>
		// 	<Link to="/friends" className="p-2">Friends</Link>
		// 	<Link to="/leaderboard" className="p-2">Leaderboard</Link>
		// </nav>

		<nav className="bg-blue03 w-full shadow-xl text-center text-white">
		<div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
			<a className="flex items-center space-x-3 rtl:space-x-reverse">
				<img src="../../public/favicon.svg" className="h-7" alt="Logo" />
				<span className="self-center text-xl text-heading font-semibold whitespace-nowrap">Tic tac toe 2.0</span>
			</a>
			<button data-collapse-toggle="navbar-default" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-default" aria-expanded="false">
				<span className="sr-only">Open main menu</span>
				<svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h14"/></svg>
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
