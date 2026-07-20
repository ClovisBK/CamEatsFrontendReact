import axios from "axios"

const axiosInstance = axios.create({
    // baseURL: "https://cameats-api.duckdns.org/api"
    baseURL: "https://localhost:7070/api"
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('cameats_token')
        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Interceptor for clearing expired tokens
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const isLoginRequest = error.config?.url?.includes('Auth/login')
        if(error.response?.status === 401 && !isLoginRequest){
            localStorage.removeItem('cameats_token')
            localStorage.removeItem('cameats_user')
            window.__cameats_logout?.()
            window.dispatchEvent(new CustomEvent('session-expired'))
        }
        return Promise.reject(error)
    }
)
export default axiosInstance;