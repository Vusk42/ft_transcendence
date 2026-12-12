import { Button } from "../components/Button.tsx";
import { useNavigate } from "react-router-dom";

function Home() {
	const navigate = useNavigate();

	function register()
	{	navigate("/register");	}

	return (
		<>
			<h1 className="text-3xl font-bold underline">
				Transcendence
			</h1>
			Tic tac toe 2.0 <br/>
			<Button variant="primary" navigate={register}>
				Register
			</Button>
			<Button variant="primary" onClick={() => console.log("clic")}>
				Login
			</Button>
		</>
	);
}

export default Home;
