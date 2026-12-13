import { useNavigate } from "react-router-dom";

import { Button } from "../components/Button.tsx";
import { NavBarLogIn } from "../components/NavBarLogIn.tsx";
import { NavBarLogOut } from "../components/NavBarLogOut.tsx";
import { Body } from "../components/Body.tsx";
import { Footer } from "../components/Footer.tsx";

function Home() {
	const navigate = useNavigate();

	function register()
	{	navigate("/register");	}

	function login()
	{	navigate("/login");	}

	return (
		<>
			<NavBarLogOut/>
			<Body>
				<h1 className="text-3xl font-bold underline">
					Transcendence
				</h1>
				Tic tac toe 2.0 <br/>
				<Button label="Register" variant="v1" navigate={register}/>
				<Button label="Login" variant="v1" navigate={login}/>
			</Body>
			<Footer/>
		</>
	);
}

export default Home;
