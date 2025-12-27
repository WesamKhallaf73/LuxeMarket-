import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Newsletter from '../components/Newsletter';

const Home = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3002/api/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error('Error fetching products:', err));
    }, []);

    return (
        <main>
            <Hero />

            <Features />

            {/* Featured Categories (Simplified for now) */}
            <section className="section-padding container">
                <h2 className="h2" style={{ textAlign: 'center' }}>Shop by Category</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
                    {['Electronics', 'Fashion', 'Home', 'Accessories'].map((cat, i) => (
                        <Link key={i} to={`/shop?category=${cat}`} className="category-card" style={{
                            background: 'var(--color-surface)',
                            padding: '2rem',
                            borderRadius: 'var(--radius-md)',
                            textAlign: 'center',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s',
                            display: 'block' // Added display: 'block' for Link
                        }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--color-primary)'; e.currentTarget.style.color = 'white'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-surface)'; e.currentTarget.style.color = 'var(--color-text-main)'; }}
                        >
                            {cat}
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="section-padding container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '2rem' }}>
                    <div>
                        <span style={{ color: 'var(--color-accent)', fontWeight: '600', letterSpacing: '1px' }}>CURATED FOR YOU</span>
                        <h2 className="h2" style={{ marginBottom: 0 }}>Featured Products</h2>
                    </div>
                    <button className="btn btn-secondary">View All</button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Promotional Banner */}
            <section className="section-padding" style={{ paddingBottom: 0 }}>
                <div className="container">
                    <div style={{
                        background: "url('https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1600&q=80') center/cover",
                        borderRadius: 'var(--radius-lg)',
                        padding: '6rem 2rem',
                        textAlign: 'center',
                        color: 'white',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.7))' }}></div>
                        <div style={{ position: 'relative', zIndex: 2 }}>
                            <h2 className="h2" style={{ color: 'white', marginBottom: '1rem' }}>Limitless Luxury. Exclusive Deals.</h2>
                            <p style={{ maxWidth: '600px', margin: '0 auto 2rem', color: '#e2e8f0', fontSize: '1.1rem' }}>
                                Get up to 40% off on selected premium items this week.
                            </p>
                            <button className="btn" style={{ background: 'white', color: 'var(--color-primary)' }}>
                                Shop Deals
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <Testimonials />

            <Newsletter />
        </main>
    );
};

export default Home;
