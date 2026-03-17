import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

export const getMenu = () => api.get('/menu');
export const createMenuItem = (formData) => api.post('/menu', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
});
export const updateMenuItem = (id, formData) => api.put(`/menu/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
});
export const deleteMenuItem = (id) => api.delete(`/menu/${id}`);

export default api;
