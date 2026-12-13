import { useNavigate } from "react-router-dom";

import { Button } from "../components/Button.tsx";
import { NavBarLogOut } from "../components/NavBarLogOut.tsx";
import { Body } from "../components/Body.tsx";
import { Footer } from "../components/Footer.tsx";

function Login() {
	const navigate = useNavigate();

	function profil()
	{	navigate("/profil");	}

	return (
		<>
			<NavBarLogOut/>
			<Body>
				Login
				<Button label="Login" variant="v1" navigate={profil}/>
			</Body>
			<Footer/>
		</>
	);
}

export default Login;
