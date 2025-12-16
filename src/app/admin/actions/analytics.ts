"use server";

import { API_BASE } from "@/lib/api/client";

export async function getDashboard() {
	const res = await fetch(`${API_BASE}/api/admin/dashboard/`, { cache: "no-store", credentials: "include" });
	if (!res.ok) throw new Error(`getDashboard failed: ${res.status}`);
	return res.json();
}

export async function getUserStats() {
	const res = await fetch(`${API_BASE}/api/admin/stats/users`, { cache: "no-store", credentials: "include" });
	if (!res.ok) throw new Error(`getUserStats failed: ${res.status}`);
	return res.json();
}
