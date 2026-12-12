import { Button } from "../components/Button.tsx";
import { useNavigate } from "react-router-dom";

function Login() {
	const navigate = useNavigate();

	function profil()
	{	navigate("/profil");	}

	return (
		<>
			Login
			<Button label="Login" variant="v1" navigate={profil}/>
		</>
	);
}

export default Login;
