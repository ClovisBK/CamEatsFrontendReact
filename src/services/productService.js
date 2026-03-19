import axiosInstance from "../api/axiosInstance"

export const getProducts = async () => {
    const response = await axiosInstance.get("/product/products");
    return response.data;
};

export const addProduct = async (formData) => {
    const response = await axiosInstance.post("/product", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
}

export const updateProduct = async (id, formData) => {
    const response = await axiosInstance.put(`/product/${id}`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};

export const deleteProduct = async (id) => {
    const response = await axiosInstance.delete(`/product/${id}`);
    return response.data;
};