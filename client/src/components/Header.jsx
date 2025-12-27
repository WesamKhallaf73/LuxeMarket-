import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { cartCount, toggleCart } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container header-content">
                {/* Logo */}
                <Link to="/" className="logo">
                    LuxeMarket
                </Link>

                {/* Desktop Nav */}
                <nav className="desktop-nav">
                    <ul className="nav-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/shop">Shop</Link></li>
                        <li><Link to="/categories">Categories</Link></li>
                        <li><Link to="/new-arrivals">New Arrivals</Link></li>
                        <li><Link to="/about">About</Link></li>
                    </ul>
                </nav>

                {/* Icons */}
                <div className="header-icons">

                    <Link to="/search" className="icon-link"><Search size={22} /></Link>
                    <Link to="/wishlist" className="icon-link"><Heart size={22} /></Link>
                    <button className="icon-link cart-icon" onClick={toggleCart}>
                        <ShoppingBag size={22} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </button>
                    <Link to="/login" className="icon-link"><User size={22} /></Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="icon-btn mobile-menu-toggle"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isMobileMenuOpen && (
                <nav className="mobile-nav animate-fade-in">
                    <ul className="mobile-nav-links">
                        <li><Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link></li>
                        <li><Link to="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link></li>
                        <li><Link to="/categories" onClick={() => setIsMobileMenuOpen(false)}>Categories</Link></li>
                        <li><Link to="/new-arrivals" onClick={() => setIsMobileMenuOpen(false)}>New Arrivals</Link></li>
                        <li><Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link></li>
                    </ul>
                </nav>
            )}

            <style jsx="true">{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: transparent;
          transition: background 0.3s ease, box-shadow 0.3s ease;
          padding: 1.5rem 0;
        }

        .header.scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: var(--shadow-sm);
          padding: 1rem 0;
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-family: var(--font-serif);
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-primary);
          letter-spacing: -0.02em;
        }

        .desktop-nav {
          display: none;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-links a {
          font-weight: 500;
          color: var(--color-text-main);
          position: relative;
          font-size: 0.95rem;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--color-accent);
          transition: width 0.3s ease;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .header-icons {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .icon-btn {
          color: var(--color-text-main);
          padding: 0.5rem;
          border-radius: 50%;
          transition: background 0.2s ease, transform 0.2s ease;
        }

        .icon-btn:hover {
          background: var(--color-surface);
          transform: scale(1.05);
        }

        .cart-btn {
          position: relative;
        }

        .cart-count {
          position: absolute;
          top: -2px;
          right: -2px;
          background: var(--color-primary);
          color: white;
          font-size: 0.7rem;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        .mobile-menu-toggle {
          display: block;
        }

        .mobile-nav {
          position: fixed;
          top: 70px; /* Approx header height */
          left: 0;
          right: 0;
          background: white;
          padding: 1rem;
          box-shadow: var(--shadow-md);
          border-top: 1px solid var(--color-surface);
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .mobile-nav-links a {
          display: block;
          padding: 0.75rem;
          font-weight: 500;
          border-bottom: 1px solid var(--color-surface);
        }

        @media (min-width: 768px) {
          .desktop-nav {
             display: block;
          }
          .mobile-menu-toggle {
            display: none;
          }
          .mobile-nav {
            display: none;
          }
        }
      `}</style>
        </header>
    );
};

export default Header;
