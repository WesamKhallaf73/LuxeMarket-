import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
    const orderId = Math.floor(Math.random() * 1000000);

    return (
        <div className="container section-padding" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ color: '#10b981', marginBottom: '1.5rem' }}>
                <CheckCircle size={64} />
            </div>
            <h1 className="h1" style={{ marginBottom: '1rem' }}>Order Confirmed!</h1>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                Thank you for your purchase. Your order has been received.
            </p>
            <p style={{ fontWeight: '600', marginBottom: '2rem' }}>Order ID: #{orderId}</p>

            <div style={{ background: 'var(--color-surface)', padding: '1.5rem', borderRadius: 'var(--radius-md)', maxWidth: '400px', margin: '0 auto 2rem' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                    We've sent a confirmation email to your inbox. We'll notify you when your items ship.
                </p>
            </div>

            <Link to="/shop" className="btn btn-primary">
                Continue Shopping <ArrowRight size={18} />
            </Link>
        </div>
    );
};

export default OrderSuccess;
