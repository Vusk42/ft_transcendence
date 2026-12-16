import { useNavigate } from "react-router-dom";

import { Button } from "../components/Button.tsx";

function Register() {
	const navigate = useNavigate();

	function home()
	{	navigate("/");	}

	return (
		<>
			Register
			<Button label="submit" variant="v1" onClick={home}/>
		</>
	);
}

export default Register;
