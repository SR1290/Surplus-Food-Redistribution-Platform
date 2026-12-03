import axios from 'axios';

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
    timeout: 15000,
});

// Attach JWT token to requests if present in localStorage
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('foodconnect_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for clear error message extraction
API.interceptors.response.use(
    (response) => response,
    (error) => {
        const message =
            error.response?.data?.message ||
            error.message ||
            'Something went wrong with the server.';
        return Promise.reject(new Error(message));
    }
);

export default API;
