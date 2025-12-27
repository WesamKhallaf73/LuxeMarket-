import React from 'react';
import { ShoppingBag, Star, Eye, Heart } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToast } = useToast();
  const { addToWishlist, isInWishlist } = useWishlist();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation(); // Prevent navigating to product details
    addToCart(product);
    addToast(`Added ${product.name} to cart`, 'success');
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    navigate(`/product/${product.id}`);
  }

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToWishlist(product);
  };

  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product.id}`)} style={{ cursor: 'pointer' }}>
      <div className="product-image-container">
        <img src={product.imageUrl || product.image} alt={product.name} className="product-image" />
        <div className="product-overlay">
          <button className="icon-btn" onClick={handleAddToCart} title="Add to Cart">
            <ShoppingBag size={20} />
          </button>
          <button className="icon-btn" onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.id}`) }} title="Quick View">
            <Eye size={20} />
          </button>
          <button
            className={`icon-btn ${isWishlisted ? 'active-wishlist' : ''}`}
            onClick={handleWishlist}
            title="Wishlist"
          >
            <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>
        {product.discount > 0 && <span className="badge discount">-{product.discount}%</span>}
        {product.isNew && <span className="badge new">New</span>}
      </div>

      <div className="product-info">
        <div className="rating-container">
          <Star size={14} fill="#fbbf24" stroke="#fbbf24" />
          <span className="rating-text">{product.rating}</span>
        </div>
        <h3 className="product-title">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <div className="product-price-row">
          <span className="current-price">${product.price}</span>
          <span className="original-price">${(product.price * 1.25).toFixed(2)}</span>
        </div>
      </div>

      <style jsx="true">{`
        .product-card {
          background: white;
          border-radius: var(--radius-md);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          group: true;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }

        .product-image-container {
          position: relative;
          border-radius: var(--radius-md);
          overflow: hidden;
          padding-top: 100%; /* Square aspect ratio 1:1 */
          background: var(--color-surface);
        }

        .product-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .product-card:hover .product-image {
          transform: scale(1.05); /* Zoom effect */
        }

        .product-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: var(--color-accent);
          color: white;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 600;
        }

        .product-actions {
          position: absolute;
          bottom: 10px;
          right: 10px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s ease;
        }

        .product-card:hover .product-actions {
          opacity: 1;
          transform: translateY(0);
        }

        .action-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: white;
          color: var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
          transition: background 0.2s;
        }

        .action-btn:hover {
          background: var(--color-primary);
          color: white;
        }

        .product-info {
          padding: 1rem 0.5rem;
        }

        .rating-container {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 0.5rem;
        }

        .rating-text {
          font-size: 0.8rem;
          color: var(--color-text-muted);
          font-weight: 500;
        }

        .product-title {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 0.25rem;
          color: var(--color-text-main);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .product-category {
          font-size: 0.8rem;
          color: var(--color-text-muted);
          margin-bottom: 0.5rem;
        }

        .product-price-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .current-price {
          font-weight: 700;
          color: var(--color-primary);
        }

        .original-price {
          font-size: 0.85rem;
          color: var(--color-text-muted);
          text-decoration: line-through;
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
