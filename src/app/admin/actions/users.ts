"use server";

import { API_BASE } from "@/lib/api/client";

export async function getUsers(params?: Record<string, string | number | undefined>) {
	const q = params ? `?${new URLSearchParams(Object.entries(params).filter(([,v]) => v !== undefined).map(([k,v]) => [k, String(v)]) as any).toString()}` : "";
	const res = await fetch(`${API_BASE}/api/admin/users${q}`.replace(/\/\/+/, "/"), {
		cache: "no-store",
		credentials: "include",
	});
	if (!res.ok) throw new Error(`getUsers failed: ${res.status}`);
	return res.json();
}

export async function getUserDetail(id: string | number) {
	const res = await fetch(`${API_BASE}/api/admin/users/${id}`, {
		cache: "no-store",
		credentials: "include",
	});
	if (!res.ok) throw new Error(`getUserDetail failed: ${res.status}`);
	return res.json();
}
