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
			<div className="mt-8 gap-5 grid grid-cols-2 w-100 justify-center item-center mx-auto">
				<Button label="Register" variant="v1" onClick={register}/>
				<Button label="Login" variant="v1" onClick={login}/>
			</div>
		</>
	);
}

export default Home;
