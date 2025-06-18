import axios from "axios";

// جلب التوكن من localStorage (لو موجود)
const token = localStorage.getItem('user');

const https = axios.create({
  baseURL: 'http://localhost:8000/api',
  withCredentials: true,
  headers: {
    'X-Requested-With': 'XMLHttpRequest',
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }) // إضافة التوكن إذا وجد
  },
});

export default https;
