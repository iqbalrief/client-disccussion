import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080', // sesuaikan backend
});

export const setToken = (token: string) => {
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
};

export default api;
