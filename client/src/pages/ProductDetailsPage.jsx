import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FaPlay, FaStar, FaShoppingCart, FaArrowLeft } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const ProductDetailsPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState({});
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`/api/products/${id}`);
                setProduct(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching product", error);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div className="container" style={{ paddingTop: "4rem", textAlign: "center" }}>Loading...</div>;
    if (!product.name) return <div className="container" style={{ paddingTop: "4rem", textAlign: "center" }}>Product not found</div>;

    return (
        <div className="container fade-in">
            <Link to="/" className="btn btn-outline" style={{ marginTop: "2rem", display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <FaArrowLeft /> Back
            </Link>

            <div className="product-details">
                {/* Left Side: Image */}
                <div className="details-image">
                    <img src={product.image} alt={product.name} />
                </div>

                {/* Right Side: Info */}
                <div className="details-info">
                    <div className="product-category" style={{ marginBottom: "1rem" }}>{product.category}</div>
                    <h1>{product.name}</h1>

                    <div className="details-meta">
                        <span>By {product.brand}</span>
                        <div className="product-rating" style={{ marginBottom: 0 }}>
                            {[...Array(5)].map((_, i) => (
                                <FaStar key={i} color={i < Math.round(product.rating) ? "#ffc107" : "#e4e5e9"} size={16} />
                            ))}
                            <span style={{ color: "var(--text-secondary)", marginLeft: "0.5rem" }}>{product.numReviews} Reviews</span>
                        </div>
                    </div>

                    <div className="details-price">${product.price}</div>

                    <div className={`details-stock ${product.countInStock > 0 ? "in-stock" : "out-of-stock"}`}>
                        {product.countInStock > 0 ? "In Stock" : "Out of Stock"}
                    </div>

                    <p style={{ marginBottom: "2rem", fontSize: "1.1rem", color: "var(--text-secondary)" }}>
                        {product.description}
                    </p>

                    {product.countInStock > 0 && (
                        <div className="add-to-cart-container">
                            <select
                                value={qty}
                                onChange={(e) => setQty(Number(e.target.value))}
                                className="qty-select"
                            >
                                {[...Array(product.countInStock).keys()].map(x => (
                                    <option key={x + 1} value={x + 1}>
                                        {x + 1}
                                    </option>
                                ))}
                            </select>

                            <button
                                className="btn btn-primary"
                                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
                                onClick={() => {
                                    addToCart(product, qty);
                                    // Quick feedback
                                    alert("Added " + product.name + " to cart");
                                }}
                            >
                                <FaShoppingCart /> Add to Cart
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsPage;
