import API from './api';

export const createPickup = async (pickupData) => {
    const res = await API.post('/pickups', pickupData);
    return res.data;
};

export const getMyPickups = async () => {
    const res = await API.get('/pickups/my');
    return res.data;
};

export const getPickupById = async (id) => {
    const res = await API.get(`/pickups/${id}`);
    return res.data;
};

export const updatePickup = async (id, pickupData) => {
    const res = await API.put(`/pickups/${id}`, pickupData);
    return res.data;
};

export const completePickup = async (id) => {
    const res = await API.put(`/pickups/${id}/complete`);
    return res.data;
};
