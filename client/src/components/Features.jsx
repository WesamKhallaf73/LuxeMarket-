import React from 'react';
import { Truck, ShieldCheck, Clock, Award } from 'lucide-react';

const features = [
    {
        icon: <Truck size={32} />,
        title: "Fast & Free Shipping",
        description: "Enjoy free shipping on all orders over $100. Fast delivery guaranteed."
    },
    {
        icon: <ShieldCheck size={32} />,
        title: "Secure Payments",
        description: "Your transactions are safe with our industry-leading 256-bit encryption."
    },
    {
        icon: <Award size={32} />,
        title: "Premium Quality",
        description: "Hand-picked items that meet our rigorous standards for quality and durability."
    },
    {
        icon: <Clock size={32} />,
        title: "24/7 Support",
        description: "Our dedicated team of experts is here to assist you anytime, day or night."
    }
];

const Features = () => {
    return (
        <section className="section-padding container">
            <div className="features-grid">
                {features.map((feature, index) => (
                    <div key={index} className="feature-card">
                        <div className="feature-icon">{feature.icon}</div>
                        <h3 className="feature-title">{feature.title}</h3>
                        <p className="feature-desc">{feature.description}</p>
                    </div>
                ))}
            </div>

            <style jsx="true">{`
         .features-grid {
           display: grid;
           grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
           gap: 2rem;
         }

         .feature-card {
           padding: 2rem;
           border-radius: var(--radius-md);
           background: white;
           box-shadow: var(--shadow-sm);
           transition: transform 0.3s ease, box-shadow 0.3s ease;
           text-align: center;
         }

         .feature-card:hover {
           transform: translateY(-5px);
           box-shadow: var(--shadow-md);
         }

         .feature-icon {
           display: inline-flex;
           align-items: center;
           justify-content: center;
           width: 64px;
           height: 64px;
           border-radius: 50%;
           background: var(--color-surface);
           color: var(--color-primary);
           margin-bottom: 1.5rem;
           transition: background 0.3s;
         }

         .feature-card:hover .feature-icon {
           background: var(--color-primary);
           color: white;
         }

         .feature-title {
           font-size: 1.1rem;
           font-weight: 600;
           margin-bottom: 0.75rem;
         }

         .feature-desc {
           color: var(--color-text-muted);
           font-size: 0.9rem;
           line-height: 1.6;
         }
       `}</style>
        </section>
    );
};

export default Features;
