import { Button } from "../components/Button.tsx";

function Home() {
	return (
		<>
			<h1 className="text-3xl font-bold underline">
				Transcendence
			</h1>
			Tic tac toe 2.0 <br/>
			<Button variant="primary" onClick={() => console.log("clic")}>
				Register
			</Button>
			<Button variant="primary" onClick={() => console.log("clic")}>
				Login
			</Button>
		</>
	);
}

export default Home;
