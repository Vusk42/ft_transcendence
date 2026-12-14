import { useNavigate } from "react-router-dom";

import { Button } from "../components/Button.tsx";
import { Body } from "../components/Body.tsx";
import { NavBarLogOut } from "../components/NavBarLogOut.tsx";

function Register() {
	const navigate = useNavigate();

	function home()
	{	navigate("/");	}

	return (
		<>
			<Body>
				<NavBarLogOut/>
				Register
				<Button label="submit" variant="v1" navigate={home}/>
			</Body>
		</>
	);
}

export default Register;
