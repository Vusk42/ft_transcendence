import { Button } from "../components/Button.tsx";
import { useNavigate } from "react-router-dom";

function PrivacyTerms() {
	const navigate = useNavigate();

	function Home()
	{	navigate("/Home");	}

	return (
		<>
			Privacy Policy and Terms of service <br/>
			<Button label="Home" variant="v1" onClick={Home}/>
		</>
	);
}

export default PrivacyTerms;
