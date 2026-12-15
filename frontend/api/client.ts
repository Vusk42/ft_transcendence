import Cookies from "js-cookie";

const UNSAFE_METHODS = ["POST", "PUT", "PATCH", "DELETE"];

export class ApiError extends Error {
	status: number;
	data: unknown;

	constructor(status: number, data: unknown) {
		super(`HTTP ${status}`);
		this.status = status;
		this.data = data;
	}
}

export async function api<T = unknown>(url: string, method = "GET", body?: unknown): Promise<T> {
	const headers: Record<string, string> = {};

	if (body !== undefined)
		headers["Content-Type"] = "application/json";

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

	const data = res.status === 204 ? null : await res.json().catch(() => null);

	if (!res.ok)
		throw new ApiError(res.status, data);

	return data as T;
}

export default api;
