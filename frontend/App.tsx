import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Profil from "./pages/Profil";
import PlayDuo from "./pages/PlayDuo";
import PlayTrio from "./pages/PlayTrio";
import Register from "./pages/Register";
import PageNotFound from "./pages/404Page";
import PrivacyTerms from "./pages/PrivacyTerms";
import Friends from "./pages/Friends";
import Leaderboard from "./pages/Leaderboard";

import "./index.css";

function App() {
	return (
	<Routes>
		<Route path="/" element={<Home />} />
		<Route path="/login" element={<Login />} />
		<Route path="/playduo" element={<PlayDuo />} />
		<Route path="/playtrio" element={<PlayTrio />} />
		<Route path="/profil" element={<Profil />} />
		<Route path="/register" element={<Register />} />
		<Route path="/privacyterms" element={<PrivacyTerms />} />
		<Route path="/friends" element={<Friends />} />
		<Route path="/leaderboard" element={<Leaderboard />} />
		<Route path="*" element={<PageNotFound/>} />
	</Routes>
	);
}

export default App;


