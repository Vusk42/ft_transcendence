import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { api } from "../api/client.ts";

import { Button } from "../components/Button.tsx";
import { Input } from "../components/Input.tsx";

function Login() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const navigate = useNavigate();

	async function handleSubmit(e: React.FormEvent) {
		try
		{
			e.preventDefault();
			await api("/auth/csrf/");
			await api("/auth/login/", "POST", { email, password });
			navigate("/profil");
		} catch (error) {
			alert("Invalid email or password");
			console.error("Api error :", error);
		}
	}

	return (
		<>
			<div className="mt-4 font-oi text-center text-xl text-gray00">Login</div>
			<div className="mt-8 gap-5 grid grid-cols-1 w-100 justify-center item-center mx-auto">
				<form
					onSubmit={handleSubmit}
					className="form bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
					method="post">
					<div className="mb-4">
						<label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
							Email
						</label>
						{/* <input value={email} onChange={(e) => setEmail(e.target.value)}/> */}
						<Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" autoComplete="email"/>
					</div>
					<div className="mb-6">
						<label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
							Password
						</label>
						{/* <input value={password} onChange={(e) => setPassword(e.target.value)}/> */}
						<Input id="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="******************" autoComplete="current-password" type="password"/>
					</div>
					<div className="flex items-center justify-between">
						{/* <button type="submit">coucou</button> */}
						<Button label="Login" variant="v1" type="submit"/>
						<a className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800" href="#">
							Forgot Password?
						</a>
					</div>
				</form>
			</div>
			
		</>
	);
}

export default Login;
