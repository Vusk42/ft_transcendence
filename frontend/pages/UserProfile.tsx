import { useParams } from "react-router-dom";

function UserProfile() {
	const { username } = useParams();

	return <h1>Profile of {username}</h1>;
}

export default UserProfile;
