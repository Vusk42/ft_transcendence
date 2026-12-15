import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { api } from "../api/client.ts";

import { Button } from "../components/Button.tsx";
import { NavBarLogOut } from "../components/NavBarLogOut.tsx";
import { Input } from "../components/Input.tsx";
import { Body } from "../components/Body.tsx";
import { Footer } from "../components/Footer.tsx";

function Login() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const navigate = useNavigate();

	async function handleSubmit(e: React.FormEvent) {
		try
		{
			e.preventDefault();
			await api("/api/auth/csrf/");                              // 1. get csrftoken
			await api("/api/auth/login/", "POST", { email, password }); // 2. login
			navigate("/profil");
		} catch (error) {
			alert("Invalid email or password");
			console.error("Api error :", error);
		}
	}

	return (
		<>
			<Body>
				<NavBarLogOut/>
				Login
				<div className="w-full max-w-xs">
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
			</Body>
			<Footer/>
		</>
	);
}

export default Login;
