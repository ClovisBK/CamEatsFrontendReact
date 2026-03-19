import axios from "axios"

const axiosInstance = axios.create({
    baseURL: "https://localhost:7151/api"
});

export default axiosInstance;