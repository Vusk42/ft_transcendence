import { useNavigate } from "react-router-dom";

import { Button } from "../components/Button.tsx";

function Profil() {
	const navigate = useNavigate();

	function playDuo()
	{	navigate("/playduo");	}

	function playTrio()
	{	navigate("/playtrio");	}

	return (
		<>
			<Button label="playDuo" variant="v1" onClick={playDuo}/>
			<Button label="playTrio" variant="v1" onClick={playTrio}/>
		</>
	);
}

export default Profil;
