import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

const Wishlist = () => {
    const { wishlistItems, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();

    const handleMoveToCart = (product) => {
        addToCart(product);
        removeFromWishlist(product.id);
    };

    if (wishlistItems.length === 0) {
        return (
            <div className="container section-padding" style={{ textAlign: 'center', minHeight: '50vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <h2 className="h2">Your Wishlist is Empty</h2>
                <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem' }}>
                    Explore our products and save your favorites for later.
                </p>
                <Link to="/shop" className="btn btn-primary">
                    Start Browsing
                </Link>
            </div>
        );
    }

    return (
        <div className="container section-padding">
            <h1 className="h2" style={{ marginBottom: '2rem' }}>My Wishlist</h1>

            <div className="wishlist-grid">
                {wishlistItems.map(item => (
                    <div key={item.id} className="wishlist-item">
                        <Link to={`/product/${item.id}`} className="wishlist-img-link">
                            <img src={item.image} alt={item.name} className="wishlist-img" />
                        </Link>

                        <div className="wishlist-details">
                            <Link to={`/product/${item.id}`} style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.5rem', display: 'block' }}>
                                {item.name}
                            </Link>
                            <p style={{ color: 'var(--color-primary)', fontWeight: '700', marginBottom: '1rem' }}>
                                ${item.price.toFixed(2)}
                            </p>

                            <div className="wishlist-actions">
                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => handleMoveToCart(item)}
                                >
                                    <ShoppingBag size={16} /> Move to Cart
                                </button>
                                <button
                                    className="btn-icon-danger"
                                    onClick={() => removeFromWishlist(item.id)}
                                    title="Remove"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <style jsx="true">{`
        .wishlist-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 2rem;
        }

        .wishlist-item {
          display: flex;
          gap: 1.5rem;
          background: white;
          padding: 1rem;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid #f1f5f9;
          align-items: center;
        }

        .wishlist-img {
          width: 100px;
          height: 100px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }

        .wishlist-details {
          flex: 1;
        }

        .wishlist-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .btn-sm {
           padding: 0.5rem 1rem;
           font-size: 0.9rem;
        }

        .btn-icon-danger {
          color: #ef4444;
          padding: 0.5rem;
          border-radius: 50%;
          transition: background 0.2s;
        }
        
        .btn-icon-danger:hover {
          background: #fef2f2;
        }
      `}</style>
        </div>
    );
};

export default Wishlist;
