import axios from 'axios';

// Base URL for backend API. Uses Vite env var if provided, otherwise default to localhost:8080
const API_BASE = 'http://localhost:8080/api';

const api = axios.create({
	baseURL: API_BASE,
	headers: {
		'Content-Type': 'application/json'
	}
});

// Attach token from localStorage automatically
api.interceptors.request.use((config) => {
	const token = localStorage.getItem('token');
	if (token) {
		config.headers = config.headers || {};
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

export function setAuthToken(token) {
	if (token) {
		localStorage.setItem('token', token);
	} else {
		localStorage.removeItem('token');
	}
}

export const adminRegister = (userData, token) => {
	return api.post('/auth/admin/register', userData, {
		headers: {
			Authorization: `Bearer ${token}`
		}
	});
};

export const replyToFeedback = (replyData) => {
    return api.put('/admin/feedbacks/reply', replyData);
};

export const submitAdditionalFeedback = (additionalFeedbackData) => {
    return api.put('/feedback/additional', additionalFeedbackData);
};

export default api;
