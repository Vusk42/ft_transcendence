import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Profil from "./pages/Profil";
import PlayDuo from "./pages/PlayDuo";
import PlayTrio from "./pages/PlayTrio";
import Register from "./pages/Register";
import PageNotFound from "./pages/404Page";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Friends from "./pages/Friends";
import Leaderboard from "./pages/Leaderboard";
import Settings from "./pages/Settings";
import UserProfile from "./pages/UserProfile";
import Chat from "./pages/Chat";
import Play from "./pages/Play";
import Dashboard from "./pages/Dashboard";
import WsTest from "./pages/WsTest";

import "./index.css";

function App() {
	return (
	<Routes>
		<Route element={<Layout />}>
			<Route path="/" element={<Home />} />
			<Route path="/login" element={<Login />} />
			<Route path="/register" element={<Register />} />
			<Route path="/profil" element={<Profil />} />
			<Route path="/playduo" element={<PlayDuo />} />
			<Route path="/playtrio" element={<PlayTrio />} />
			<Route path="/privacy" element={<Privacy />} />
			<Route path="/terms" element={<Terms />} />
			<Route path="/friends" element={<Friends />} />
			<Route path="/leaderboard" element={<Leaderboard />} />
			<Route path="/settings" element={<Settings />} />
			<Route path="/users/:username" element={<UserProfile />} />
			<Route path="/chat" element={<Chat />} />
			<Route path="/play" element={<Play />} />
			<Route path="/dashboard" element={<Dashboard />} />
			<Route path="/ws-test" element={<WsTest />} />
			<Route path="*" element={<PageNotFound/>} />
		</Route>
	</Routes>
	);
}

export default App;
