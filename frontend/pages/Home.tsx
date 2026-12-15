import { useNavigate } from "react-router-dom";

import { Button } from "../components/Button.tsx";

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
			<Button label="Register" variant="v1" onClick={register}/>
			<Button label="Login" variant="v1" onClick={login}/>
		</>
	);
}

export default Home;
