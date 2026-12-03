import API from './api';

export const register = async (userData) => {
    const res = await API.post('/auth/register', userData);
    return res.data;
};

export const login = async (credentials) => {
    const res = await API.post('/auth/login', credentials);
    return res.data;
};

export const getMe = async () => {
    const res = await API.get('/auth/me');
    return res.data;
};

export const getProfile = async () => {
    const res = await API.get('/users/profile');
    return res.data;
};

export const updateProfile = async (profileData) => {
    const res = await API.put('/users/profile', profileData);
    return res.data;
};

export const changePassword = async (passwords) => {
    const res = await API.put('/users/password', passwords);
    return res.data;
};
