import api from './api';

export const logSearchQuery = async (query, category) => {
    try {
        const response = await api.post('/search/log', { query, category });
        return response.data;
    } catch (error) {
        console.error('Error logging search:', error);
        return null;
    }
};
