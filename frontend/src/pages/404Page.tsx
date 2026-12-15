import { Button } from "../components/Button.tsx";
import { useNavigate } from "react-router-dom";

function PageNotFound() {
	const navigate = useNavigate();

	function Home()
	{	navigate("/");	}

	return (
		<>
			404 Page not found <br/>
			<Button label="Home" variant="v1" onClick={Home}/>
		</>
	);
}

export default PageNotFound;