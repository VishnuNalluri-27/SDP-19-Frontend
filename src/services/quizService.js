import api from './api';

export const fetchQuizzes = async () => {
    const response = await api.get('/quizzes');
    return response.data;
};

export const fetchQuizById = async (id) => {
    const response = await api.get(`/quizzes/${id}`);
    return response.data;
};

export const submitQuizResult = async (quizId, score, totalQuestions) => {
    const response = await api.post('/quizzes/submit', { quizId, score, totalQuestions });
    return response.data;
};
