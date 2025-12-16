export const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "";

function buildUrl(path) {
	if (!API_BASE) return path; // allow relative for mock/dev
	if (path.startsWith("http")) return path;
	return `${API_BASE.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
}

export async function apiFetch(path, options = {}) {
	const url = buildUrl(path);
	console.log("🚀 API 요청:", url, options);
	const { headers, body, method = "GET", ...rest } = options;
	
	// JWT 토큰 가져오기 (localStorage 또는 쿠키에서)
	const token = localStorage.getItem('admin_token') || 
		(typeof document !== 'undefined' && document.cookie.match(/admin_token=([^;]+)/)?.[1]);
	
	const init = {
		method,
		credentials: "include",
		headers: {
			"Content-Type": "application/json",
			...(token && { "Authorization": `Bearer ${token}` }),
			...headers,
		},
		...rest,
	};
	if (body && typeof body !== "string") {
		init.body = JSON.stringify(body);
	}
	const res = await fetch(url, init);
	if (!res.ok) {
		let message = `Request failed (${res.status})`;
		try {
			const err = await res.json();
			message = err?.message || message;
		} catch (_) {}
		const error = new Error(message);
		error.status = res.status;
		throw error;
	}
	// try to parse json, allow empty
	try {
		return await res.json();
	} catch (_) {
		return null;
	}
}

export const api = {
	get: (p, o) => apiFetch(p, { ...o, method: "GET" }),
	post: (p, body, o) => apiFetch(p, { ...o, method: "POST", body }),
	put: (p, body, o) => apiFetch(p, { ...o, method: "PUT", body }),
	patch: (p, body, o) => apiFetch(p, { ...o, method: "PATCH", body }),
	delete: (p, o) => apiFetch(p, { ...o, method: "DELETE" }),
};
