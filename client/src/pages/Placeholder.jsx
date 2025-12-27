import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Placeholder = () => {
    const location = useLocation();
    const title = location.pathname.split('/').pop().replace('-', ' ');

    return (
        <div className="container section-padding" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <h1 className="h1" style={{ textTransform: 'capitalize', marginBottom: '1rem' }}>{title || 'Page'} Coming Soon</h1>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', maxWidth: '500px' }}>
                We are working hard to bring you this content. Stay tuned for updates!
            </p>
            <Link to="/" className="btn btn-primary">
                <ArrowLeft size={18} /> Back to Home
            </Link>
        </div>
    );
};

export default Placeholder;
