import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Profil from "./pages/Profil";
import PlayDuo from "./pages/PlayDuo";
import PlayTrio from "./pages/PlayTrio";
import Register from "./pages/Register";

function App() {
	return (
        <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/playduo" element={<PlayDuo />} />
                <Route path="/playtrio" element={<PlayTrio />} />
                <Route path="/profil" element={<Profil />} />
                <Route path="/register" element={<Register />} />
        </Routes>
	);
}

export default App;


