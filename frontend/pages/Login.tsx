import { useNavigate } from "react-router-dom";

import { Button } from "../components/Button.tsx";
import { NavBarLogOut } from "../components/NavBarLogOut.tsx";
import { Input } from "../components/Input.tsx";
import { Body } from "../components/Body.tsx";
import { Footer } from "../components/Footer.tsx";

function Login() {
	// const [username, setUser] = useState("");
	const navigate = useNavigate();

	function profil()
	{	navigate("/profil");	}

	return (
		<>
			<Body>
				<NavBarLogOut/>
				Login
				<div className="w-full max-w-xs">
					<form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
						<div className="mb-4">
							<label className="block text-gray-700 text-sm font-bold mb-2" for="username">
								Username
							</label>
							<Input placeholder="Username" autoComplete="username"/>
						</div>
						<div className="mb-6">
							<label className="block text-gray-700 text-sm font-bold mb-2" for="password">
								Password
							</label>
							<Input placeholder="******************" autoComplete="username" type="password"/>
						</div>
						<div className="flex items-center justify-between">
							<Button label="Login" variant="v1" navigate={profil}/>
							<a className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800" href="#">
								Forgot Password?
							</a>
						</div>
					</form>
				</div>
			</Body>
			<Footer/>
		</>
	);
}

export default Login;
