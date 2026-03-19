import React, { useState } from 'react'
import { updateProduct } from '../services/productService';

const EditProductForm = ({ product, onProductUpdated, onCancel }) => {
    const [name, setName] = useState(product.name);
    const [price, setPrice] = useState(product.price);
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
            await updateProduct(product.id, formData);
            setSuccessMessage("Product updated successfully");
            onProductUpdated();
        } catch (error) {
            setErrorMessage("Failed to update product. Please try again");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };
    return (
        <div style={styles.container}>
            <h2>Edit {product.name}</h2>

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
                        <label style={styles.label}>Product Price</label>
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
                        <p style={styles.imageNote}>Leave empty to keep the existing image</p>
                        {product.imageUrl && (
                            <img
                                src={product.imageUrl}
                                alt={product.name}
                                style={styles.previewImage} 
                            />
                        )}
                        <input 
                            type='file'
                            accept='image/*'
                            onChange={(e) => setImageFile(e.target.files[0])}
                            style={styles.input}
                        />
                    </div>
                    <div style={styles.fieldGroup}>
                        <label style={styles.label}>Product Image</label>
                        <p style={styles.imageNote}>Leave empty to keep the existing video</p>
                        {product.videoUrl && (
                            <video
                                src={product.videoUrl}
                                style={styles.previewImage}
                                controls
                            />
                        )}
                        <input 
                            type='file'
                            accept='video/*'
                            onChange={(e) => setVideoFile(e.target.files[0])}
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.buttonGroup}>
                        <button 
                            type='button'
                            onClick={onCancel}
                            style={styles.cancelButton}
                        >
                            Cancel
                        </button>
                        <button
                            type='submit'
                            disabled={loading}
                            style={styles.submitButton}
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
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
    imageNote: {
        fontSize: "12px",
        color: "#999",
        margin: "0",
    },
    previewImage: {
        width: "100%",
        height: "160px",
        objectFit: "cover",
        borderRadius: "8px",
        marginBottom: "8px",
    },
    input: {
        padding: "10px 12px",
        borderRadius: "8px",
        border: "1px solid #ddd",
        fontSize: "14px",
        outline: "none",
    },
    buttonGroup: {
        display: "flex",
        gap: "12px",
        marginTop: "8px",
    },
    cancelButton: {
        flex: 1,
        padding: "12px",
        backgroundColor: "#f0f0f0",
        color: "#555",
        border: "none",
        borderRadius: "8px",
        fontSize: "15px",
        fontWeight: "600",
        cursor: "pointer",
    },
    submitButton: {
        flex: 1,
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

export default EditProductForm
