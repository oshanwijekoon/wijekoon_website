import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await axios.get('/api/products');
                setProducts(data);
            } catch (error) {
                console.error('Error fetching products', error);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="fade-in">
            <section className="hero">
                <h1 className="hero-title">Oshan Wijekoon<br />With Premium Accessories</h1>
                <p className="hero-subtitle">Meticulously crafted cases, chargers, and audio gear for the modern mobile lifestyle.</p>
                <button className="btn btn-primary">Shop Now</button>
            </section>

            <div className="container">
                <h2 className="section-title" style={{ marginBottom: "2rem", fontSize: "2rem" }}>Featured Collection</h2>
                <div className="products-grid">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HomePage;
