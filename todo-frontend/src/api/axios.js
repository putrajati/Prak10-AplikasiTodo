import axios from 'axios';

// Base URL diambil dari environment variable VITE_API_URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
});

// Request Interceptor Mencatat setiap request yang dikirim ke backend (method + url)
api.interceptors.request.use(
  (config) => {
    console.log(`Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

//Response Interceptor Mencatat status setiap response yang diterima dari backend
api.interceptors.response.use(
  (response) => {
    console.log(`Response: ${response.status}`);
    return response;
  },
  (error) => {
    if (error.response) {
      console.log(`Response: ${error.response.status}`);
    } else {
      console.log('Response: Tidak ada respon dari server');
    }
    return Promise.reject(error);
  },
);

export default api;
