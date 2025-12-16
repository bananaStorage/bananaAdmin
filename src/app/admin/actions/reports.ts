"use server";

import { API_BASE } from "@/lib/api/client";

export async function getReports(params?: Record<string, string>) {
	const q = params ? `?${new URLSearchParams(params).toString()}` : "";
	const res = await fetch(`${API_BASE}/api/admin/reports${q}`, { cache: "no-store", credentials: "include" });
	if (!res.ok) throw new Error(`getReports failed: ${res.status}`);
	return res.json();
}
