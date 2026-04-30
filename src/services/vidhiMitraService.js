import api from './api';

export const logVidhiMitraQuery = async (queryText, responseText) => {
    try {
        const response = await api.post('/vidhi-mitra/log', {
            queryText,
            responseText
        });
        return response.data;
    } catch (error) {
        console.error('Error logging Vidhi Mitra query:', error);
        throw error;
    }
};
