import React from 'react';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <Link to={`/product/${product._id}`} className="product-card">
            <div className="product-image" style={{ backgroundImage: `url(${product.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            {/* Fallback if image fails or placeholder */}

            <div className="product-info">
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                    {[...Array(5)].map((_, i) => (
                        <FaStar key={i} color={i < Math.round(product.rating) ? "#ffc107" : "#e4e5e9"} size={14} />
                    ))}
                    <span style={{ color: "var(--text-secondary)", marginLeft: "0.5rem", fontSize: "0.8rem" }}>({product.numReviews})</span>
                </div>

                <div className="product-price">
                    ${product.price}
                    <div className="btn-icon">
                        <FaShoppingCart size={16} />
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
