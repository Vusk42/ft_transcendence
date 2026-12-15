import { useNavigate } from "react-router-dom";

import { Button } from "../components/Button.tsx";

function Terms() {
	const navigate = useNavigate();

	return (
		<>
			<h1>Terms of Service</h1>
			<Button label="Home" variant="v1" onClick={() => navigate("/")}/>
		</>
	);
}

export default Terms;
