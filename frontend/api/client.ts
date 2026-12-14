const UNSAFE_METHODS = ["POST", "PUT", "PATCH", "DELETE"];

export function Client({children} : {children}){

	if (UNSAFE_METHODS.includes(method)) {
			const csrf = Cookies.get("csrftoken");
			if (csrf)
					headers["X-CSRFToken"] = csrf;
	}
	
	const res = await fetch(`/api${url}`, {
			method,
			headers,
			credentials: "include",
			body: body !== undefined ? JSON.stringify(body) : undefined,
	});

}

export default Client;
