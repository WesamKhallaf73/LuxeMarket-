import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <span className="hero-badge animate-fade-in delay-100">New Collection 2026</span>
                    <h1 className="hero-title animate-fade-in delay-200">
                        Discover Products That <br />
                        <span className="highlight">Elevate Your Lifestyle</span>
                    </h1>
                    <p className="hero-subtitle animate-fade-in delay-300">
                        Experience the perfect blend of premium design, exceptional quality, and modern functionality. curated for the discerning taste.
                    </p>
                    <div className="hero-cta animate-fade-in delay-400">
                        <Link to="/shop" className="btn btn-primary" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                            Shop Now <ArrowRight size={18} />
                        </Link>
                        <Link to="/shop" className="btn btn-secondary" style={{ textDecoration: 'none', display: 'inline-block' }}>
                            Explore Categories
                        </Link>
                    </div>
                </div>
                <div className="hero-image-wrapper animate-fade-in delay-500">
                    <img
                        src="https://images.unsplash.com/photo-1491933382434-500287f9b54b?q=80&w=1000&auto=format&fit=crop"
                        alt="Premium Lifestyle"
                        className="hero-image"
                    />
                    <div className="hero-shape"></div>
                </div>
            </div>

            <style jsx="true">{`
        .hero {
          position: relative;
          padding: 8rem 0 4rem;
          background: linear-gradient(to right, #f8fafc 50%, white 50%);
          overflow: hidden;
          min-height: 90vh;
          display: flex;
          align-items: center;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 4rem;
          align-items: center;
        }

        .hero-content {
          max-width: 600px;
        }

        .hero-badge {
          display: inline-block;
          background: #e2e8f0;
          color: var(--color-primary);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .hero-title {
          font-size: 3rem;
          font-family: var(--font-serif);
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: var(--color-primary);
        }

        .highlight {
          color: transparent;
          background: var(--color-accent-gradient);
          -webkit-background-clip: text;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.125rem;
          color: var(--color-text-muted);
          margin-bottom: 2.5rem;
          line-height: 1.6;
        }

        .hero-cta {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .hero-image-wrapper {
          position: relative;
          z-index: 1;
        }

        .hero-image {
          border-radius: 2rem 0 2rem 0;
          box-shadow: var(--shadow-float);
          width: 100%;
          height: auto;
          object-fit: cover;
          position: relative;
          z-index: 2;
        }

        .hero-shape {
          position: absolute;
          top: -20px;
          right: -20px;
          width: 100%;
          height: 100%;
          border: 2px solid var(--color-accent);
          border-radius: 2rem 0 2rem 0;
          z-index: 1;
          opacity: 0.3;
        }
        
        /* Delays for animation */
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }
        .delay-500 { animation-delay: 500ms; }

        @media (min-width: 968px) {
          .hero-container {
            grid-template-columns: 1fr 1fr;
          }
          
          .hero-title {
            font-size: 4rem;
          }
        }
        
        @media (max-width: 967px) {
             .hero {
                background: white;
                text-align: center;
                padding-top: 6rem;
             }
             
             .hero-container {
                gap: 2rem;
             }
             
             .hero-content {
                margin: 0 auto;
             }
             
             .hero-cta {
                justify-content: center;
             }
        }
      `}</style>
        </section>
    );
};

export default Hero;
