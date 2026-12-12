import { Button } from "../components/Button.tsx";
import { useNavigate } from "react-router-dom";

function Register() {
	const navigate = useNavigate();

	function home()
	{	navigate("/");	}

	return (
		<>
			Register
			<Button label="submit" variant="v1" navigate={home}/>
		</>
	);
}

export default Register;
