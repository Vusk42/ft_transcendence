import { useNavigate } from "react-router-dom";

import { Button } from "../components/Button.tsx";
import { NavBarLogIn } from "../components/NavBarLogIn.tsx";
import { Body } from "../components/Body.tsx";
import { Footer } from "../components/Footer.tsx";

function Profil() {
	const navigate = useNavigate();

	function playDuo()
	{	navigate("/playduo");	}

	function playTrio()
	{	navigate("/playtrio");	}

	return (
		<>
			<NavBarLogIn/>
			<Body>
				<Button label="playDuo" variant="v1" navigate={playDuo}/>
				<Button label="playTrio" variant="v1" navigate={playTrio}/>
			</Body>
			<Footer/>
		</>
	);
}

export default Profil;
