import API from './api';

export const createRequest = async (requestData) => {
    const res = await API.post('/requests', requestData);
    return res.data;
};

export const getMyRequests = async () => {
    const res = await API.get('/requests/my');
    return res.data;
};

export const getReceivedRequests = async () => {
    const res = await API.get('/requests/received');
    return res.data;
};

export const approveRequest = async (id) => {
    const res = await API.put(`/requests/${id}/approve`);
    return res.data;
};

export const rejectRequest = async (id, reason = '') => {
    const res = await API.put(`/requests/${id}/reject`, { reason });
    return res.data;
};

export const cancelRequest = async (id) => {
    const res = await API.put(`/requests/${id}/cancel`);
    return res.data;
};
