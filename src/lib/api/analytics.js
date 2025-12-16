import { api } from "./client";

export const analyticsApi = {
	dashboard: () => api.get(`/api/admin/dashboard/`),
	users: () => api.get(`/api/admin/stats/users`),
	contents: () => api.get(`/api/admin/stats/contents`),
	transactions: () => api.get(`/api/admin/stats/transactions`),
	reports: () => api.get(`/api/admin/stats/reports`),
	financial: () => api.get(`/api/admin/stats/financial`),
	trend: (params) => api.get(`/api/admin/stats/trend${params ? `?${new URLSearchParams(params).toString()}` : ""}`),
};
