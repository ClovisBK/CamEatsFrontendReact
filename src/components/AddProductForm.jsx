import React, { useState } from 'react'
import { addProduct } from '../services/productService';

const AddProductForm = ({onProductAdded}) => {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [imageFile, setImageFile] = useState(null);
    const [videoFile, setVideoFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccessMessage("");
        setErrorMessage("");

        try {
            const formData = new FormData();
            formData.append("Name", name);
            formData.append("Price", price);
            if (imageFile) {
                formData.append("ImageFile", imageFile);
            }
            if(videoFile){
                formData.append("VideoFile", videoFile);
            }

            await addProduct(formData);
            setSuccessMessage("Product added successfully");
            setName("");
            setPrice("");
            setImageFile(null);
            setVideoFile(null);
            onProductAdded();
        }
        catch (error) {
            setErrorMessage("Failed to add product. Please Try again.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };
    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>Add New Product</h2>

            {successMessage && <p style={styles.success}>{successMessage}</p>}
            {errorMessage && <p style={styles.error}>{errorMessage}</p>}

            <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.fieldGroup}>
                    <label style={styles.label}>Product Name</label>
                    <input
                        type='text'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder='Enter product name'
                        required
                        style={styles.input}
                    />
                </div>
                <div style={styles.fieldGroup}>
                    <label style={styles.label}>Price</label>
                    <input
                        type='number'
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder='Enter price'
                        required
                        style={styles.input}
                    />
                </div>
                <div style={styles.fieldGroup}>
                    <label style={styles.label}>Product Image</label>
                    <input
                        type='file'
                        accept='image/*'
                        onChange={(e) => setImageFile(e.target.files[0])}
                        style={styles.input}
                    />
                </div>
                <div style={styles.fieldGroup}>
                    <label style={styles.label}>Product video</label>
                    <input
                        type='file'
                        accept='video/*'
                        onChange={(e) => setVideoFile(e.target.files[0])}
                        style={styles.input}
                    />
                </div>
                <button type='submit' disabled={loading} style={styles.button}>
                    {loading ? "Saving..." : "Add Product"}
                </button>
            </form>
        </div>
    )
}


const styles = {
    container: {
        maxWidth: "480px",
        margin: "40px auto",
        padding: "32px",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
        fontFamily: "sans-serif",
    },
    heading: {
        marginBottom: "24px",
        fontSize: "22px",
        color: "#333",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "16px",
    },
    fieldGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "6px",
    },
    label: {
        fontSize: "14px",
        fontWeight: "600",
        color: "#555",
    },
    input: {
        padding: "10px 12px",
        borderRadius: "8px",
        border: "1px solid #ddd",
        fontSize: "14px",
        outline: "none",
    },
    button: {
        marginTop: "8px",
        padding: "12px",
        backgroundColor: "#4f46e5",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        fontSize: "15px",
        fontWeight: "600",
        cursor: "pointer",
    },
    success: {
        color: "green",
        fontSize: "14px",
        marginBottom: "12px",
    },
    error: {
        color: "red",
        fontSize: "14px",
        marginBottom: "12px",
    },
};

export default AddProductForm
