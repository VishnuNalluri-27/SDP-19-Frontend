import api from './api';

export const fetchDiscussions = async (category) => {
    const params = category && category !== 'All' ? { category } : {};
    const response = await api.get('/discussions', { params });
    return response.data;
};

export const createDiscussion = async (title, content, category) => {
    const response = await api.post('/discussions', { title, content, category });
    return response.data;
};

export const addComment = async (discussionId, content) => {
    const response = await api.post(`/discussions/${discussionId}/comments`, { content });
    return response.data;
};

export const likeDiscussion = async (discussionId) => {
    const response = await api.post(`/discussions/${discussionId}/like`);
    return response.data;
};
