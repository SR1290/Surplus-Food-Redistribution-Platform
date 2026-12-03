import React from 'react';
import { useNotification } from '../context/NotificationContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

const ToastContainer = () => {
    const { toasts, removeToast } = useNotification();

    if (!toasts || toasts.length === 0) return null;

    const getIcon = (type) => {
        switch (type) {
            case 'success':
                return <CheckCircle2 size={20} color="#16a34a" />;
            case 'error':
                return <AlertCircle size={20} color="#ef4444" />;
            case 'warning':
                return <AlertTriangle size={20} color="#f59e0b" />;
            default:
                return <Info size={20} color="#2563eb" />;
        }
    };

    const getBorderColor = (type) => {
        switch (type) {
            case 'success': return '#16a34a';
            case 'error': return '#ef4444';
            case 'warning': return '#f59e0b';
            default: return '#2563eb';
        }
    };

    return (
        <div style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            maxWidth: '380px'
        }}>
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    style={{
                        background: '#ffffff',
                        borderLeft: `4px solid ${getBorderColor(toast.type)}`,
                        borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-xl)',
                        padding: '14px 18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        animation: 'slideUp 0.25s ease'
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {getIcon(toast.type)}
                        <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-main)' }}>
                            {toast.message}
                        </span>
                    </div>
                    <button
                        onClick={() => removeToast(toast.id)}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--text-subtle)',
                            padding: '4px',
                            display: 'flex',
                            alignItems: 'center'
                        }}
                    >
                        <X size={16} />
                    </button>
                </div>
            ))}
        </div>
    );
};

export default ToastContainer;
