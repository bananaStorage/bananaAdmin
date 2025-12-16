"use client";

import { useEffect, useState } from "react";
import { reportsApi } from "@/lib/api/reports";

export function useReports(initialParams = {}) {
	const [params, setParams] = useState(initialParams);
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const reload = async (p = params) => {
		setLoading(true);
		setError(null);
		try {
			const res = await reportsApi.list(p);
			setData(res?.data || res || []);
		} catch (e) {
			setError(e);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		reload();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return { data, loading, error, params, setParams, reload };
}
