import api from './api';

export const fetchArticles = async (category) => {
    const params = category && category !== 'All' ? { category } : {};
    const response = await api.get('/articles', { params });
    return response.data;
};

export const fetchArticleById = async (id) => {
    const response = await api.get(`/articles/${id}`);
    return response.data;
};

export const markArticleRead = async (id) => {
    const response = await api.post(`/articles/${id}/read`);
    return response.data;
};
