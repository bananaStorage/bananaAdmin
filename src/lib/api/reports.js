import { api } from "./client";

export const reportsApi = {
	list: (params) => api.get(`/api/admin/reports${params ? `?${new URLSearchParams(params).toString()}` : ""}`),
	get: (id) => api.get(`/api/admin/reports/${id}`),
	updateStatus: (id, body) => api.put(`/api/admin/reports/${id}/status`, body),
	action: (id, body) => api.post(`/api/admin/reports/${id}/action`, body),
	resolve: (id, body) => api.post(`/api/admin/reports/${id}/resolve`, body),
	stats: () => api.get(`/api/admin/reports/stats`),
};
