
function getCookie(name : string) {
	let cookieValue = null;
	if (document.cookie && document.cookie !== '') {
		const cookies = document.cookie.split(';');
		for (let i = 0; i < cookies.length; i++) {
			const cookie = cookies[i].trim();
			// Does this cookie string begin with the name we want?
			if (cookie.substring(0, name.length + 1) === (name + '=')) {
				cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
				break;
			}
		}
	}
	return cookieValue;
}

export async function api(path: string, method = "GET", body?: unknown) {
	const headers: Record<string, string> = { "Content-Type": "application/json" };

	if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
		const csrf = getCookie("csrftoken");
		if (csrf)
			headers["X-CSRFToken"] = csrf;
	}

	const res = await fetch(path, {
		method,
		headers,
		credentials: "include",
		body: body !== undefined ? JSON.stringify(body) : undefined,
	});
	if (!res.ok)
		throw new Error(`HTTP ${res.status}`);

	return res.json();
}

export default api;
