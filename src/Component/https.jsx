import axios from "axios";

const https = axios.create({
  baseURL: 'https://api.dumbucks.com/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

https.interceptors.request.use(config => {
  const token = localStorage.getItem('user');
  if (token) config.headers['Authorization'] = `Bearer ${token}`;
  return config;
});

// https.interceptors.response.use(
//   res => res,
//   async error => {
//     const originalRequest = error.config;
//     if (
//       error.response &&
//       error.response.status === 401 &&
//       !originalRequest._retry
//     ) {
//       originalRequest._retry = true;
//       try {
//         const oldToken = localStorage.getItem('user');
//         const res = await axios.post(
//           'http://localhost:8000/api/user/Refresh',
//           {},
//           { headers: { Authorization: `Bearer ${oldToken}` } }
//         );
//         localStorage.setItem('user', res.data.token);
//         originalRequest.headers['Authorization'] = `Bearer ${res.data.token}`;
//         return https(originalRequest);
//       } catch (refreshError) {
//         localStorage.removeItem('user');
//         return Promise.reject(refreshError);
//       }
//     }
//     return Promise.reject(error);
//   }
// );

export default https;
