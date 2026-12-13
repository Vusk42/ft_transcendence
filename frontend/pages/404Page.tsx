import { Button } from "../components/Button.tsx";
import { useNavigate } from "react-router-dom";

function PageNotFound() {
	const navigate = useNavigate();

	function Home()
	{	navigate("/Home");	}

	return (
		<>
			404 Page not found <br/>
			<Button label="Home" variant="v1" navigate={Home}/>
		</>
	);
}

export default PageNotFound;