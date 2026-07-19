
import axiosInstance from "../api/axiosInstance"

export const loginUser = async (email, password) => {
    const response = await axiosInstance.post('/Auth/login', {
        email,
        password
    });
    return response.data;
}

export const registerUser = async (formData) => {
    const response = await axiosInstance.post('/Auth/register', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
}

export const forgotPassword = async (email) => {
    const response = await axiosInstance.post('/Auth/forgot-password', {email});
    return response.data
}

export const getProfile = async () => {
    const response = await axiosInstance.get('/Auth/profile')
    return response.data
}

export const updateProfile = async (formData) => {
    const response = await axiosInstance.put('/Auth/profile', formData, {
        headers: {'Content-Type': 'multipart/form-data'}
    })
    return response.data
}

export const resetPassword = async (email, token, newPassword) => {
    const response = await axiosInstance.post('/Auth/reset-password',
         {
            email,
            token,
            newPassword,
            confirmPassword: newPassword
            })
    return response.data
}

export const decodeToken = (token) => {
    try{
        const payload = token.split('.')[1];
        const decoded = JSON.parse(atob(payload));
        return decoded;
    }catch{
        return null;
    }
}