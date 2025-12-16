import { api } from "./client";

export const usersApi = {
	list: (params) => api.get(`/api/admin/users${params ? `?${new URLSearchParams(params).toString()}` : ""}`),
	get: (id) => api.get(`/api/admin/users/${id}`),
	updateStatus: (id, body) => api.put(`/api/admin/users/${id}/status`, body),
	updateRole: (id, body) => api.put(`/api/admin/users/${id}/role`, body),
	updateReputation: (id, body) => api.put(`/api/admin/users/${id}/reputation`, body),
	transactions: (id, params) => api.get(`/api/admin/users/${id}/transactions${params ? `?${new URLSearchParams(params).toString()}` : ""}`),
	reports: (id, params) => api.get(`/api/admin/users/${id}/reports${params ? `?${new URLSearchParams(params).toString()}` : ""}`),
	stats: () => api.get(`/api/admin/users/stats`),
};
