"use client";

import { useEffect, useState } from "react";
import { analyticsApi } from "@/lib/api/analytics";

export function useDashboard() {
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const reload = async () => {
		setLoading(true);
		setError(null);
		try {
			const res = await analyticsApi.dashboard();
			setData(res);
		} catch (e) {
			setError(e);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		reload();
	}, []);

	return { data, loading, error, reload };
}
