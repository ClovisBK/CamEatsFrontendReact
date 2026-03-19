import React, { useEffect, useState } from 'react'
import { deleteProduct, getProducts } from '../services/productService';
import AddProductForm from '../components/AddProductForm';
import EditProductForm from '../components/EditProductForm';

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [deleteError, setDeleteError] = useState("");

    const fetchProducts = async () => {
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            setErrorMessage("Failed to load products.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleEditClick = (product) => {
        setSelectedProduct(product);
        setIsEditing(true);
    };
    const handleCancelEdit = () => {
        setSelectedProduct(null);
        setIsEditing(false);
    }

    const handleProductUpdated = () => {
        setSelectedProduct(null);
        setIsEditing(false);
        fetchProducts();
    };

    const handleDeleteClick = async (id) => {
        const confirmed = window.confirm("Are you sure you want to delete this product?");
        if (!confirmed) return;

        try {
            await deleteProduct(id);
            fetchProducts();
        } catch (error) {
            setDeleteError("Failed to delete product");
            console.error(error);
        }
    }


    return (
        <div style={styles.page}>
            <h1 style={styles.pageTitle}>Store Products</h1>

            {isEditing && selectedProduct ? (
                <EditProductForm
                    product={selectedProduct}
                    onProductUpdated={handleProductUpdated}
                    onCancel={handleCancelEdit}
                />) : (

                <AddProductForm onProductAdded={fetchProducts} />
            )}
            <div style={styles.section}>
                <h2 style={styles.sectionTile}>All Products</h2>

                {loading && <p style={styles.info}>Loading Products...</p>}
                {errorMessage && <p style={styles.error}>{errorMessage}</p>}
                {deleteError && <p style={styles.error}>{deleteError}</p>}
                {!loading && products.length === 0 && (<p style={styles.info}>No products found</p>)}

                <div style={styles.grid}>
                    {products.map((product) => (
                        <div key={product.id} style={styles.card}>
                            {product.imageUrl ? (
                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    style={styles.image}
                                />
                            ) : (
                                <div style={styles.noImage}>
                                    No Image
                                </div>
                            )}
                            {product.videoUrl && (
                                <video
                                    src={product.videoUrl}
                                    controls
                                    style={styles.video}
                                />
                            )}
                            <div style={styles.cardBody}>
                                <h3 style={styles.productName}>{product.name}</h3>
                                <p>FCFA {parseFloat(product.price).toFixed(1)}</p>

                                <div style={styles.cardActions}>
                                    <button 
                                    onClick={() => handleEditClick(product)}
                                    style={styles.editButton}
                                    >Edit</button>
                                    <button
                                        onClick={() => handleDeleteClick(product.id)}
                                        style={styles.deleteButton}
                                    >Delete</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}


const styles = {
    page: {
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "40px 20px",
        fontFamily: "sans-serif",
    },
    pageTitle: {
        textAlign: "center",
        fontSize: "28px",
        fontWeight: "700",
        color: "#333",
        marginBottom: "32px",
    },
    section: {
        maxWidth: "900px",
        margin: "40px auto 0 auto",
    },
    sectionTitle: {
        fontSize: "20px",
        fontWeight: "600",
        color: "#444",
        marginBottom: "20px",
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px",
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
        overflow: "hidden",
    },
    image: {
        width: "100%",
        height: "180px",
        objectFit: "cover",
    },
    noImage: {
        width: "100%",
        height: "180px",
        backgroundColor: "#e0e0e0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#999",
        fontSize: "14px",
    },
    cardBody: {
        padding: "12px 16px",
    },
    productName: {
        fontSize: "15px",
        fontWeight: "600",
        color: "#333",
        marginBottom: "6px",
    },
    productPrice: {
        fontSize: "14px",
        color: "#4f46e5",
        fontWeight: "600",
    },
    info: {
        color: "#888",
        fontSize: "14px",
    },
    error: {
        color: "red",
        fontSize: "14px",
    },
    cardActions: {
        display: "flex",
        gap: "8px",
        marginTop: "10px",
    },
    editButton: {
        flex: 1,
        padding: "8px",
        backgroundColor: "#4f46e5",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        fontSize: "13px",
        fontWeight: "600",
        cursor: "pointer",
    },
    deleteButton: {
        flex: 1,
        padding: "8px",
        backgroundColor: "#ef4444",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        fontSize: "13px",
        fontWeight: "600",
        cursor: "pointer",
    },
    video: {
        width: "100%",
        maxWidth: "180px",
        objectFit: "cover",
    }
};
export default ProductsPage
