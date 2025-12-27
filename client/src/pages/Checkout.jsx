import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const { addToast } = useToast();

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        cardName: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate processing
        setTimeout(() => {
            clearCart();
            addToast('Order placed successfully!', 'success');
            navigate('/order-success');
        }, 1500);
    };

    if (cartItems.length === 0) {
        return (
            <div className="container section-padding" style={{ textAlign: 'center' }}>
                <h2 className="h2">Your cart is empty</h2>
                <button onClick={() => navigate('/shop')} className="btn btn-primary">Start Shopping</button>
            </div>
        )
    }

    return (
        <div className="container section-padding">
            <h1 className="h2" style={{ marginBottom: '2rem' }}>Checkout</h1>

            <div className="checkout-grid">
                {/* Left Column: Form */}
                <div className="checkout-form-container">
                    <form id="checkout-form" onSubmit={handleSubmit}>
                        <section style={{ marginBottom: '2rem' }}>
                            <h3 className="h3">Shipping Information</h3>
                            <div className="form-row">
                                <input className="input" name="firstName" placeholder="First Name" required onChange={handleChange} />
                                <input className="input" name="lastName" placeholder="Last Name" required onChange={handleChange} />
                            </div>
                            <input className="input full" name="email" type="email" placeholder="Email Address" required onChange={handleChange} />
                            <input className="input full" name="address" placeholder="Address" required onChange={handleChange} />
                            <div className="form-row">
                                <input className="input" name="city" placeholder="City" required onChange={handleChange} />
                                <input className="input" name="zip" placeholder="ZIP Code" required onChange={handleChange} />
                            </div>
                        </section>

                        <section>
                            <h3 className="h3">Payment Details</h3>
                            <input className="input full" name="cardName" placeholder="Name on Card" required onChange={handleChange} />
                            <input className="input full" name="cardNumber" placeholder="Card Number" required onChange={handleChange} />
                            <div className="form-row">
                                <input className="input" name="expiry" placeholder="MM/YY" required onChange={handleChange} />
                                <input className="input" name="cvv" placeholder="CVV" required onChange={handleChange} />
                            </div>
                        </section>
                    </form>
                </div>

                {/* Right Column: Order Summary */}
                <div className="order-summary">
                    <h3 className="h3">Order Summary</h3>
                    <div className="summary-items">
                        {cartItems.map(item => (
                            <div key={item.id} className="summary-item">
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', borderRadius: '4px', objectFit: 'cover' }} />
                                    <div>
                                        <p style={{ fontWeight: '600', fontSize: '0.9rem' }}>{item.name}</p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Qty: {item.quantity}</p>
                                    </div>
                                </div>
                                <span style={{ fontWeight: '600' }}>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="summary-totals">
                        <div className="total-row">
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="total-row">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className="total-row total">
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                    </div>

                    <button type="submit" form="checkout-form" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
                        Place Order
                    </button>
                </div>
            </div>

            <style jsx="true">{`
        .checkout-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
        }

        @media (min-width: 900px) {
          .checkout-grid {
            grid-template-columns: 1.5fr 1fr;
          }
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .input {
          width: 100%;
          padding: 1rem;
          border: 1px solid var(--color-surface);
          background: #f8fafc;
          border-radius: var(--radius-sm);
          font-family: inherit;
        }
        
        .input.full {
           margin-bottom: 1rem;
           width: 100%;
        }

        .order-summary {
          background: #f8fafc;
          padding: 2rem;
          border-radius: var(--radius-md);
          align-self: start;
        }

        .summary-items {
          max-height: 300px;
          overflow-y: auto;
          margin-bottom: 1.5rem;
          padding-right: 0.5rem;
        }

        .summary-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #e2e8f0;
        }

        .total-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          color: var(--color-text-muted);
        }

        .total-row.total {
          color: var(--color-primary);
          font-weight: 700;
          font-size: 1.25rem;
          margin-top: 1rem;
          border-top: 2px solid #e2e8f0;
          padding-top: 1rem;
        }
      `}</style>
        </div>
    );
};

export default Checkout;
