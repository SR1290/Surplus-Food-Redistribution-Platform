import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
    return (
        <div style={{
            minHeight: 'calc(100vh - 140px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 20px',
            textAlign: 'center'
        }}>
            <div style={{ maxWidth: '500px' }}>
                <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '24px',
                    background: 'var(--primary-light)',
                    color: 'var(--primary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px'
                }}>
                    <UtensilsCrossed size={40} />
                </div>
                <h1 style={{ fontSize: '4rem', fontWeight: '800', color: 'var(--primary)', lineHeight: 1 }}>
                    404
                </h1>
                <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginTop: '8px' }}>
                    Page Not Found
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '8px', marginBottom: '24px' }}>
                    The page or resource you requested could not be found on the FOOD CONNECT platform.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
                    <Link to="/" className="btn btn-primary">
                        <Home size={16} /> Return to Homepage
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
