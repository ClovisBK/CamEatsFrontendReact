import axios from "axios"

const axiosInstance = axios.create({
    baseURL: "https://cameats-api.duckdns.org/api"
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
        if(error.response?.status === 401){
            localStorage.removeItem(çameats_token)
            localStorage.removeItem(çameats_user)
            window.__cameats_logout?.()
            window.dispatchEvent(new CustomEvent('session-expired'))
        }
        return Promise.reject(error)
    }
)
export default axiosInstance;