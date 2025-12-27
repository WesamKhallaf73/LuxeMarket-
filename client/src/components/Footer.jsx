import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand Column */}
                    <div className="footer-col brand-col">
                        <h3 className="footer-logo">LuxeMarket</h3>
                        <p className="footer-desc">
                            Elevating your lifestyle with premium products, curated design, and exceptional quality. Experience the difference.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-icon"><Facebook size={20} /></a>
                            <a href="#" className="social-icon"><Instagram size={20} /></a>
                            <a href="#" className="social-icon"><Twitter size={20} /></a>
                            <a href="#" className="social-icon"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h4 className="col-title">Shop</h4>
                        <ul className="footer-links">
                            <li><Link to="/new-arrivals">New Arrivals</Link></li>
                            <li><Link to="/best-sellers">Best Sellers</Link></li>
                            <li><Link to="/categories">Categories</Link></li>
                            <li><Link to="/deals">Deals</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="footer-col">
                        <h4 className="col-title">Support</h4>
                        <ul className="footer-links">
                            <li><Link to="/help">Help Center</Link></li>
                            <li><Link to="/shipping">Shipping & Returns</Link></li>
                            <li><Link to="/track">Track Order</Link></li>
                            <li><Link to="/faq">FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="footer-col">
                        <h4 className="col-title">Contact Us</h4>
                        <ul className="contact-list">
                            <li><MapPin size={16} /> 123 Luxury Ave, NY 10001</li>
                            <li><Phone size={16} /> +1 (800) 123-4567</li>
                            <li><Mail size={16} /> support@luxemarket.com</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2024 LuxeMarket. All rights reserved.</p>
                    <div className="payment-icons">
                        {/* Payment icons could go here */}
                        <span>Privacy Policy</span> | <span>Terms of Service</span>
                    </div>
                </div>
            </div>

            <style jsx="true">{`
        .footer {
          background: #0f172a;
          color: #f8fafc;
          padding: 4rem 0 2rem;
          margin-top: 4rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .footer-logo {
          font-family: var(--font-serif);
          font-size: 1.75rem;
          margin-bottom: 1rem;
        }

        .footer-desc {
          color: #94a3b8;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-icon {
          color: #94a3b8;
          transition: color 0.3s;
        }

        .social-icon:hover {
          color: white;
        }

        .col-title {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .footer-links li {
          margin-bottom: 0.75rem;
        }

        .footer-links a {
          color: #94a3b8;
          transition: color 0.3s;
        }

        .footer-links a:hover {
          color: white;
          padding-left: 5px;
        }

        .contact-list li {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #94a3b8;
          margin-bottom: 1rem;
        }

        .footer-bottom {
          border-top: 1px solid #1e293b;
          padding-top: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          text-align: center;
          color: #64748b;
          font-size: 0.875rem;
        }

        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row;
            justify-content: space-between;
          }
        }
      `}</style>
        </footer>
    );
};

export default Footer;
