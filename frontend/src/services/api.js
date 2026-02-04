import axios from 'axios';
const api = axios.create({ baseURL: 'http://localhost:3000/v1/api' });

api.interceptors.response.use(
    res => res,
    err => Promise.reject(err.response?.data?.error || "Network Error")
);
export default api;