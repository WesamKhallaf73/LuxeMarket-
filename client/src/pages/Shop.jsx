import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();
    const category = searchParams.get('category'); // Read ?category=X

    useEffect(() => {
        setLoading(true);
        // Construct URL based on presence of category
        const url = category
            ? `http://localhost:3002/api/products?category=${category}`
            : 'http://localhost:3002/api/products';

        fetch(url)
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching products:', err);
                setLoading(false);
            });
    }, [category]); // Re-run when category changes

    return (
        <div className="section-padding container">
            <div className="shop-header" style={{ marginBottom: '2rem' }}>
                <h1 className="h2">{category ? `Shop ${category}` : 'Shop All Products'}</h1>
                <p style={{ color: 'var(--color-text-muted)' }}>
                    {category
                        ? `Browse our exclusive collection of ${category.toLowerCase()}.`
                        : 'Browse our exclusive collection of premium items.'}
                </p>
            </div>

            {loading ? (
                <p>Loading products...</p>
            ) : (
                <>
                    {products.length === 0 ? (
                        <p>No products found in this category.</p>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                            {products.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Shop;
