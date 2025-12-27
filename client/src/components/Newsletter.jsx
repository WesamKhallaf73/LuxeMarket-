import React, { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Newsletter = () => {
    const [email, setEmail] = useState('');
    const { addToast } = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            addToast('Thanks for subscribing!', 'success');
            setEmail('');
        }
    };

    return (
        <section className="section-padding container">
            <div className="newsletter-wrapper">
                <div className="newsletter-content">
                    <div className="icon-wrapper">
                        <Mail size={32} />
                    </div>
                    <h2 className="h2" style={{ color: 'white', marginBottom: '0.5rem' }}>Join Our Community</h2>
                    <p style={{ color: '#94a3b8', marginBottom: '2rem', maxWidth: '500px' }}>
                        Subscribe to our newsletter and receive exclusive access to limited editions, new arrivals, and special offers.
                    </p>

                    <form onSubmit={handleSubmit} className="newsletter-form">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="newsletter-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button type="submit" className="subscribe-btn">
                            Subscribe <ArrowRight size={18} />
                        </button>
                    </form>

                    <p className="privacy-note">
                        By subscribing you agree to our Privacy Policy.
                    </p>
                </div>
            </div>

            <style jsx="true">{`
        .newsletter-wrapper {
          background: var(--color-primary);
          border-radius: var(--radius-lg);
          padding: 4rem 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        
        /* Background pattern similar to "Why Choose Us" logic but more subtle */
        .newsletter-wrapper::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at top right, rgba(59, 130, 246, 0.1), transparent 40%);
        }

        .newsletter-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .icon-wrapper {
          width: 60px;
          height: 60px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          margin-bottom: 1.5rem;
        }

        .newsletter-form {
          display: flex;
          width: 100%;
          max-width: 500px;
          background: rgba(255,255,255,0.1);
          padding: 5px;
          border-radius: var(--radius-full);
          border: 1px solid rgba(255,255,255,0.1);
        }

        .newsletter-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 0 1.5rem;
          color: white;
          font-family: inherit;
          outline: none;
        }
        
        .newsletter-input::placeholder {
           color: #94a3b8;
        }

        .subscribe-btn {
          background: white;
          color: var(--color-primary);
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-full);
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: transform 0.2s;
        }

        .subscribe-btn:hover {
          transform: scale(1.05);
        }
        
        .privacy-note {
           margin-top: 1rem;
           font-size: 0.75rem;
           color: #64748b;
        }
        
        @media (max-width: 640px) {
           .newsletter-form {
              flex-direction: column;
              background: transparent;
              border: none;
              gap: 1rem;
           }
           
           .newsletter-input {
              width: 100%;
              background: rgba(255,255,255,0.1);
              padding: 1rem;
              border-radius: var(--radius-full);
           }
           
           .subscribe-btn {
              width: 100%;
              justify-content: center;
           }
        }
      `}</style>
        </section>
    );
};

export default Newsletter;
