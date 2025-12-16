"use server";

import { API_BASE } from "@/lib/api/client";

export async function getContents(params?: Record<string, string>) {
	const q = params ? `?${new URLSearchParams(params).toString()}` : "";
	const res = await fetch(`${API_BASE}/api/admin/contents${q}`, { cache: "no-store", credentials: "include" });
	if (!res.ok) throw new Error(`getContents failed: ${res.status}`);
	return res.json();
}
