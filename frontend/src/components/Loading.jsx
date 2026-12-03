import React from 'react';
import { Loader2 } from 'lucide-react';

const Loading = ({ text = "Loading Food Connect..." }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '280px',
            gap: '14px',
            padding: '40px'
        }}>
            <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                border: '3px solid var(--primary-light)',
                borderTopColor: 'var(--primary)',
                animation: 'spin 0.8s linear infinite'
            }} />
            <p style={{
                color: 'var(--text-muted)',
                fontSize: '0.95rem',
                fontWeight: '500'
            }}>
                {text}
            </p>
            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default Loading;
