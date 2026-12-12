import { Button } from "../components/Button.tsx";
import { useNavigate } from "react-router-dom";

function Home() {
	const navigate = useNavigate();

	function register()
	{	navigate("/register");	}

	function login()
	{	navigate("/login");	}

	return (
		<>
			<h1 className="text-3xl font-bold underline">
				Transcendence
			</h1>
			Tic tac toe 2.0 <br/>
			<Button label="Register" variant="v1" navigate={register}/>
			<Button label="Login" variant="v1" navigate={login}/>
		</>
	);
}

export default Home;
