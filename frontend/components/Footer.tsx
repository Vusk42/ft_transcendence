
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
					<a href="#" className="p-2">2026 Tic Tac Toe All rights served</a>
					<a href="#" className="p-2">By mrudloff, pswirgie, afons, mcommun, pcaplat</a>
					<a href="/privacy" className="p-2">Privacy Policy</a>
					<a href="/terms" className="p-2">Terms of Service</a>
				</div>
			</div>
		</>
	);
}

export default Footer;
