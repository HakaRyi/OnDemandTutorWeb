import axios from 'axios';

const axiosClient = axios.create({
    baseURL: 'https://localhost:7069/api',
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true,
});

axiosClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        return Promise.reject(error);
    },
);

export default axiosClient;
