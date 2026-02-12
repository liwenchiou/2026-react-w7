import axios from 'axios';

const apiAxios = axios.create({
  baseURL: `https://ec-course-api.hexschool.io/v2`,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiAxios.interceptors.request.use(
  (config) => {
    const token = document.cookie.replace(/(?:(?:^|.*;\s*)hexToken\s*=\s*([^;]*).*$)|^.*$/, '$1');
    if (token) {
      config.headers.Authorization = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export { apiAxios };
