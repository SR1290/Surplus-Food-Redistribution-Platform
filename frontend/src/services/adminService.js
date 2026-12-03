import API from './api';

export const getStatistics = async () => {
    const res = await API.get('/admin/statistics');
    return res.data;
};

export const getAllUsers = async (params = {}) => {
    const res = await API.get('/admin/users', { params });
    return res.data;
};

export const toggleVerifyUser = async (id) => {
    const res = await API.put(`/admin/users/${id}/verify`);
    return res.data;
};

export const deleteUser = async (id) => {
    const res = await API.delete(`/admin/users/${id}`);
    return res.data;
};

export const getAllDonations = async (params = {}) => {
    const res = await API.get('/admin/donations', { params });
    return res.data;
};

export const getAllRequests = async () => {
    const res = await API.get('/admin/requests');
    return res.data;
};
