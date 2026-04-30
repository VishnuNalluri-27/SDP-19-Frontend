import api from './api';

export const fetchAmendments = async () => {
    const response = await api.get('/amendments');
    return response.data;
};

export const createAmendment = async (data) => {
    const response = await api.post('/amendments', data);
    return response.data;
};

export const updateAmendment = async (id, data) => {
    const response = await api.put(`/amendments/${id}`, data);
    return response.data;
};
