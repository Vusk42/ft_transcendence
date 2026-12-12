import { Button } from "../components/Button.tsx";
import { useNavigate } from "react-router-dom";

function Profil() {
	const navigate = useNavigate();

	function playDuo()
	{	navigate("/playduo");	}

	function playTrio()
	{	navigate("/playtrio");	}

	return (
		<>
			<Button label="playDuo" variant="v1" navigate={playDuo}/>
			<Button label="playTrio" variant="v1" navigate={playTrio}/>
		</>
	);
}

export default Profil;
