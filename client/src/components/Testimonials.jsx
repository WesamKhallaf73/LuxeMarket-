import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "Sarah Johnson",
        role: "Interior Designer",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
        content: "LuxeMarket has completely transformed how I shop for decor. The curation is impeccable and the shipping was incredibly fast."
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Tech Enthusiast",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
        content: "The quality of the electronics is unmatched. I appreciate the modern selection avoiding the clutter found on other sites."
    },
    {
        id: 3,
        name: "Emma Davis",
        role: "Lifestyle Blogger",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
        content: "Finally, an e-commerce store that prioritizes aesthetics without compromising on service. Highly recommended!"
    }
];

const Testimonials = () => {
    return (
        <section className="section-padding" style={{ background: 'var(--color-surface)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 className="h2">What Our Customers Say</h2>
                    <p style={{ color: 'var(--color-text-muted)' }}>Over 10,000 satisfied customers worldwide.</p>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((t) => (
                        <div key={t.id} className="testimonial-card">
                            <div className="quote-icon">"</div>
                            <p className="testimonial-content">{t.content}</p>

                            <div className="testimonial-author">
                                <img src={t.image} alt={t.name} className="author-image" />
                                <div>
                                    <h4 className="author-name">{t.name}</h4>
                                    <p className="author-role">{t.role}</p>
                                </div>
                            </div>

                            <div className="testimonial-rating">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} fill="#fbbf24" stroke="#fbbf24" />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx="true">{`
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .testimonial-card {
          background: white;
          padding: 2rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          position: relative;
        }

        .quote-icon {
          font-family: var(--font-serif);
          font-size: 4rem;
          color: var(--color-surface);
          line-height: 1;
          position: absolute;
          top: 1rem;
          right: 2rem;
          opacity: 0.5;
        }

        .testimonial-content {
          font-size: 1.05rem;
          line-height: 1.6;
          color: var(--color-text-main);
          margin-bottom: 1.5rem;
          font-style: italic;
          position: relative;
          z-index: 1;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .author-image {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
        }

        .author-name {
          font-weight: 600;
          font-size: 0.95rem;
        }

        .author-role {
          font-size: 0.8rem;
          color: var(--color-text-muted);
        }
        
        .testimonial-rating {
           margin-top: 1rem;
           display: flex;
           gap: 2px;
        }
      `}</style>
        </section>
    );
};

export default Testimonials;
