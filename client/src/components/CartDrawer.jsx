import React from 'react';
import { X, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>Shopping Cart ({cartItems.length})</h3>
          <button onClick={() => setIsCartOpen(false)} className="close-btn"><X size={24} /></button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty.</p>
              <button
                className="btn btn-secondary"
                onClick={() => { setIsCartOpen(false); navigate('/shop'); }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="item-image" />
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p className="item-price">${item.price}</p>
                  <div className="item-controls">
                    <div className="quantity-ctrl">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}><Trash2 size={16} /></button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <span className="total-amount">${cartTotal.toFixed(2)}</span>
            </div>
            <button
              className="btn btn-primary checkout-btn"
              onClick={() => { setIsCartOpen(false); navigate('/checkout'); }}
            >
              Checkout <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>

      <style jsx="true">{`
        .cart-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1001;
          backdrop-filter: blur(2px);
        }

        .cart-drawer {
          position: fixed;
          top: 0;
          right: 0;
          height: 100%;
          width: 100%;
          max-width: 400px;
          background: white;
          z-index: 1002;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-xl);
          animation: slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .cart-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--color-surface);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .cart-items {
          flex: 1;
          overflow-y: auto;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .cart-item {
          display: flex;
          gap: 1rem;
        }

        .item-image {
          width: 80px;
          height: 80px;
          object-fit: cover;
          border-radius: var(--radius-sm);
          background: var(--color-surface);
        }

        .item-details {
          flex: 1;
        }

        .item-details h4 {
          font-size: 0.95rem;
          margin-bottom: 0.25rem;
        }

        .item-price {
          font-weight: 600;
          color: var(--color-primary);
          margin-bottom: 0.5rem;
        }

        .item-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .quantity-ctrl {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--color-surface);
          padding: 2px 8px;
          border-radius: var(--radius-full);
        }

        .quantity-ctrl button {
          padding: 4px;
        }

        .remove-btn {
          color: #ef4444;
          padding: 4px;
        }

        .cart-footer {
          padding: 1.5rem;
          border-top: 1px solid var(--color-surface);
        }

        .cart-total {
          display: flex;
          justify-content: space-between;
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .checkout-btn {
          width: 100%;
        }
        
        .empty-cart {
          text-align: center;
          margin-top: 50%;
          transform: translateY(-50%);
          color: var(--color-text-muted);
        }
        
        .empty-cart p {
          margin-bottom: 1rem;
        }

        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
};

export default CartDrawer;
