import api, { setAccessToken } from './api';

export const loginAPI = async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
        setAccessToken(response.data.token);
    }
    return response.data;
};

export const signupAPI = async (name, email, password, role) => {
    const response = await api.post('/auth/register', { name, email, password, role });
    if (response.data.token) {
        setAccessToken(response.data.token);
    }
    return response.data;
};

export const logoutAPI = async () => {
    await api.post('/auth/logout');
    setAccessToken(null);
    localStorage.removeItem('cc_user');
};

export const getCurrentUser = async () => {
    const response = await api.get('/auth/me');
    return response.data;
};

export const updateProfileAPI = async (data) => {
    const response = await api.put('/users/profile', data);
    return response.data;
};
