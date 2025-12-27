import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    const { addToast } = useToast();

    useEffect(() => {
        fetch(`http://localhost:3002/api/products/${id}`)
            .then(res => res.json())
            .then(data => {
                setProduct(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching product:', err);
                setLoading(false);
            });
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product);
        addToast(`Added ${product.name} to cart`);
    };

    if (loading) return <div className="container section-padding">Loading...</div>;
    if (!product) return <div className="container section-padding">Product not found. <Link to="/shop">Back to Shop</Link></div>;

    return (
        <div className="container section-padding">
            <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--color-text-muted)' }}>
                <ArrowLeft size={16} /> Back to Shop
            </Link>

            <div className="product-details-grid">
                <div className="product-image-large">
                    <img src={product.image} alt={product.name} />
                </div>

                <div className="product-info-col">
                    <div className="product-meta">
                        <span className="badge">{product.category}</span>
                        <div className="rating">
                            <Star size={16} fill="#fbbf24" stroke="#fbbf24" />
                            <span>{product.rating}</span>
                        </div>
                    </div>

                    <h1 className="h2" style={{ marginBottom: '1rem' }}>{product.name}</h1>
                    <p className="price" style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-primary)', marginBottom: '1.5rem' }}>
                        ${product.price}
                    </p>

                    <p className="description" style={{ color: 'var(--color-text-muted)', lineHeight: '1.7', marginBottom: '2rem' }}>
                        {product.description}
                    </p>

                    <button className="btn btn-primary" onClick={handleAddToCart} style={{ width: '100%' }}>
                        <ShoppingBag size={20} /> Add to Cart
                    </button>
                </div>
            </div>

            <style jsx="true">{`
        .product-details-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
        }
        
        @media (min-width: 768px) {
          .product-details-grid {
            grid-template-columns: 1fr 1fr;
            align-items: center;
          }
        }
        
        .product-image-large {
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: var(--color-surface);
        }
        
        .product-image-large img {
          width: 100%;
          height: auto;
          display: block;
        }
        
        .product-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }
        
        .badge {
          background: var(--color-surface);
          padding: 4px 12px;
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          font-weight: 600;
        }
        
        .rating {
          display: flex;
          align-items: center;
          gap: 4px;
        }
      `}</style>
        </div>
    );
};

export default ProductDetails;
