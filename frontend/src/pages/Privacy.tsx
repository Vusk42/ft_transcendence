import { useNavigate } from "react-router-dom";

import { Button } from "../components/Button.tsx";

function Privacy() {
	const navigate = useNavigate();

	return (
		<>
			<h1>Privacy Policy</h1>
			<Button label="Home" variant="v1" onClick={() => navigate("/")}/>
		</>
	);
}

export default Privacy;
