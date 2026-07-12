import axios from 'axios';

const TOKEN_KEY = 'transitops_access_token';
const REFRESH_KEY = 'transitops_refresh_token';
const client = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', headers: { 'Content-Type': 'application/json' } });
client.interceptors.request.use((config) => { const token = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
client.interceptors.response.use((response) => response, async (error) => {
  const request = error.config;
  const refreshToken = localStorage.getItem(REFRESH_KEY) || sessionStorage.getItem(REFRESH_KEY);
  if (error.response?.status === 401 && !request._retry && refreshToken) {
    request._retry = true;
    try { const { data } = await axios.post(`${client.defaults.baseURL}/auth/refresh`, { refreshToken }); localStorage.setItem(TOKEN_KEY, data.accessToken); localStorage.setItem(REFRESH_KEY, data.refreshToken); request.headers.Authorization = `Bearer ${data.accessToken}`; return client(request); } catch { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(REFRESH_KEY); sessionStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(REFRESH_KEY); }
  }
  return Promise.reject(error);
});
export { TOKEN_KEY, REFRESH_KEY };
export default client;
