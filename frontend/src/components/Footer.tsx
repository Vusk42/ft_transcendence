import { Link } from "react-router-dom";

export function Footer ()
{
	return (
		<>
			<div className="bg-blue02">
				<div className="relative flex py-5 items-center">
					<div className="flex-grow border-t border-gray-400"></div>
					<div className="flex-grow border-t border-gray-400"></div>
				</div>
				<div className="flex flex-col sm:flex-row sm:justify-center text-blue01 shadow-xl text-center">
					<span className="p-2">2026 Tic Tac Toe All rights reserved</span>
					<span className="p-2">By mrudloff, pswirgie, afons, mcommun, pcaplat</span>
					<Link to="/privacy" className="p-2">Privacy Policy</Link>
					<Link to="/terms" className="p-2">Terms of Service</Link>
				</div>
			</div>
		</>
	);
}

export default Footer;
