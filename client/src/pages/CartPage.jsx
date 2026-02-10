import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FaTrash, FaArrowLeft } from 'react-icons/fa';

const CartPage = () => {
    const { cartItems, removeFromCart } = useCart();

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);

    return (
        <div className="container fade-in">
            <h1 className="section-title">Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <div style={{ textAlign: "center", padding: "4rem 0" }}>
                    <p style={{ fontSize: "1.2rem", marginBottom: "1.5rem" }}>Your cart is empty.</p>
                    <Link to="/" className="btn btn-primary">Go Shopping</Link>
                </div>
            ) : (
                <div className="product-details" style={{ display: "block" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "3fr 1fr", gap: "2rem" }}>
                        <div className="cart-items">
                            {cartItems.map(item => (
                                <div key={item._id} className="cart-item" style={{ display: "flex", gap: "1rem", backgroundColor: "var(--surface-color)", padding: "1rem", borderRadius: "12px", marginBottom: "1rem", alignItems: "center" }}>
                                    <img src={item.image} alt={item.name} style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "8px" }} />
                                    <div style={{ flex: 1 }}>
                                        <Link to={`/product/${item._id}`} style={{ fontWeight: "600", fontSize: "1.1rem" }}>{item.name}</Link>
                                        <div style={{ color: "var(--text-secondary)" }}>${item.price} x {item.qty}</div>
                                    </div>
                                    <div style={{ fontWeight: "700", fontSize: "1.2rem", color: "var(--primary-color)" }}>${(item.price * item.qty).toFixed(2)}</div>
                                    <button onClick={() => removeFromCart(item._id)} className="btn btn-outline" style={{ padding: "0.5rem", border: "none", color: "#ef4444" }}>
                                        <FaTrash />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="cart-summary" style={{ backgroundColor: "var(--surface-color)", padding: "1.5rem", borderRadius: "12px", height: "fit-content" }}>
                            <h2 style={{ marginTop: 0, marginBottom: "1rem" }}>Summary</h2>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem", fontSize: "1.2rem" }}>
                                <span>Subtotal</span>
                                <span style={{ fontWeight: "700" }}>${subtotal}</span>
                            </div>
                            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "1.5rem" }}>Taxes and shipping calculated at checkout.</p>
                            <button className="btn btn-primary" style={{ width: "100%" }}>Checkout</button>
                            <Link to="/" style={{ display: "block", textAlign: "center", marginTop: "1rem", fontSize: "0.9rem", color: "var(--text-secondary)" }}>Continue Shopping</Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
