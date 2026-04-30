import api from './api';

export const fetchDashboardStats = async () => {
    const response = await api.get('/dashboard/stats');
    return response.data;
};

export const fetchRights = async () => {
    const response = await api.get('/rights');
    return response.data;
};

export const fetchFlashcards = async () => {
    const response = await api.get('/flashcards');
    return response.data;
};

export const fetchAllUsers = async () => {
    const response = await api.get('/admin/users');
    return response.data;
};
