import API from './api';

export const getDonations = async (params = {}) => {
    const res = await API.get('/donations', { params });
    return res.data;
};

export const getDonationById = async (id) => {
    const res = await API.get(`/donations/${id}`);
    return res.data;
};

export const getMyDonations = async (params = {}) => {
    const res = await API.get('/donations/my', { params });
    return res.data;
};

export const createDonation = async (formData) => {
    const res = await API.post('/donations', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
};

export const updateDonation = async (id, formData) => {
    const res = await API.put(`/donations/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
};

export const deleteDonation = async (id) => {
    const res = await API.delete(`/donations/${id}`);
    return res.data;
};

export const updateDonationStatus = async (id, status) => {
    const res = await API.put(`/donations/${id}/status`, { status });
    return res.data;
};

export const getPublicStats = async () => {
    const res = await API.get('/donations/stats/summary');
    return res.data;
};

