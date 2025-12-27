import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { addToast } = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock Signup Logic
        setTimeout(() => {
            addToast('Account created! Welcome to LuxeMarket.', 'success');
            navigate('/');
        }, 1000);
    };

    return (
        <div className="container section-padding" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="auth-card">
                <h1 className="h2" style={{ textAlign: 'center', marginBottom: '2rem' }}>Create Account</h1>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            className="input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            className="input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            className="input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                        Create Account
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--color-text-muted)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: '600' }}>Login</Link>
                </p>
            </div>

            <style jsx="true">{`
        .auth-card {
           background: white;
           padding: 3rem;
           border-radius: var(--radius-lg);
           box-shadow: var(--shadow-lg);
           width: 100%;
           max-width: 450px;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .input {
          width: 100%;
          padding: 0.875rem;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius-sm);
          font-family: inherit;
          transition: border-color 0.2s;
        }

        .input:focus {
          border-color: var(--color-primary);
          outline: none;
        }
      `}</style>
        </div>
    );
};

export default Signup;
