import { api } from "./client";

export const contentsApi = {
	list: (params) => api.get(`/api/admin/contents${params ? `?${new URLSearchParams(params).toString()}` : ""}`),
	get: (id) => api.get(`/api/admin/contents/${id}`),
	updateStatus: (id, body) => api.put(`/api/admin/contents/${id}/status`, body),
	remove: (id) => api.delete(`/api/admin/contents/${id}`),
	stats: () => api.get(`/api/admin/contents/stats`),
	categories: {
		list: () => api.get(`/api/admin/categories`),
		create: (body) => api.post(`/api/admin/categories`, body),
		update: (id, body) => api.put(`/api/admin/categories/${id}`, body),
		remove: (id) => api.delete(`/api/admin/categories/${id}`),
	},
};
