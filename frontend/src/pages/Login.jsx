import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { UtensilsCrossed, Lock, Mail, ArrowRight, ShieldCheck, HeartHandshake, Utensils } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { login } = useAuth();
    const { showToast } = useNotification();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const loggedInUser = await login(email, password);
            showToast(`Welcome back, ${loggedInUser.name}! 👋`, 'success');

            if (from) {
                navigate(from, { replace: true });
            } else if (loggedInUser.role === 'admin') {
                navigate('/admin/dashboard', { replace: true });
            } else if (loggedInUser.role === 'donor') {
                navigate('/donor/dashboard', { replace: true });
            } else {
                navigate('/recipient/dashboard', { replace: true });
            }
        } catch (err) {
            setError(err.message || 'Invalid email or password. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Quick demo login fill
    const fillDemoCredentials = (role) => {
        setPassword('password123');
        if (role === 'donor') {
            setEmail('annapoorna@gmail.com');
        } else if (role === 'recipient') {
            setEmail('anbuillam@gmail.com');
        } else if (role === 'admin') {
            setEmail('admin@foodconnect.org');
        }
    };

    return (
        <div style={{
            minHeight: 'calc(100vh - 140px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 20px',
            background: 'linear-gradient(135deg, #f8fafc 0%, #f0fdf4 100%)'
        }}>
            <div style={{ maxWidth: '460px', width: '100%' }}>
                {/* Form Card */}
                <div className="card" style={{ padding: '36px', boxShadow: 'var(--shadow-xl)' }}>
                    {/* Brand Header */}
                    <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                        <div style={{
                            width: '52px',
                            height: '52px',
                            borderRadius: '14px',
                            background: 'var(--primary-gradient)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fff',
                            marginBottom: '12px',
                            boxShadow: '0 4px 12px rgba(22, 163, 74, 0.3)'
                        }}>
                            <UtensilsCrossed size={26} />
                        </div>
                        <h2 style={{ fontSize: '1.75rem', fontWeight: '800' }}>Welcome Back</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
                            Sign in to your FOOD CONNECT account
                        </p>
                    </div>

                    {/* Error Banner */}
                    {error && (
                        <div style={{
                            backgroundColor: '#fee2e2',
                            border: '1px solid #fca5a5',
                            color: '#b91c1c',
                            padding: '12px 16px',
                            borderRadius: 'var(--radius-md)',
                            fontSize: '0.88rem',
                            marginBottom: '20px'
                        }}>
                            {error}
                        </div>
                    )}

                    {/* Login Form */}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">
                                <Mail size={16} /> Email Address
                            </label>
                            <input
                                type="email"
                                className="form-input"
                                placeholder="name@organization.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '24px' }}>
                            <label className="form-label">
                                <Lock size={16} /> Password
                            </label>
                            <input
                                type="password"
                                className="form-input"
                                placeholder="Enter password (demo: password123)"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%', padding: '12px', fontSize: '1rem' }}
                            disabled={loading}
                        >
                            {loading ? 'Authenticating...' : 'Sign In'} <ArrowRight size={16} />
                        </button>
                    </form>

                    {/* Quick Demo Login Presets */}
                    <div style={{
                        marginTop: '28px',
                        paddingTop: '20px',
                        borderTop: '1px solid var(--border-color)',
                        textAlign: 'center'
                    }}>
                        <div style={{
                            fontSize: '0.78rem',
                            fontWeight: '700',
                            color: 'var(--text-subtle)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            marginBottom: '12px'
                        }}>
                            Quick Demo One-Click Login
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                            <button
                                type="button"
                                onClick={() => fillDemoCredentials('donor')}
                                className="btn btn-outline btn-sm"
                                style={{ fontSize: '0.78rem', padding: '6px 4px' }}
                            >
                                <Utensils size={13} color="var(--primary)" /> Donor
                            </button>
                            <button
                                type="button"
                                onClick={() => fillDemoCredentials('recipient')}
                                className="btn btn-outline btn-sm"
                                style={{ fontSize: '0.78rem', padding: '6px 4px' }}
                            >
                                <HeartHandshake size={13} color="var(--secondary)" /> Recipient
                            </button>
                            <button
                                type="button"
                                onClick={() => fillDemoCredentials('admin')}
                                className="btn btn-outline btn-sm"
                                style={{ fontSize: '0.78rem', padding: '6px 4px' }}
                            >
                                <ShieldCheck size={13} color="#7c3aed" /> Admin
                            </button>
                        </div>
                    </div>

                    {/* Register link */}
                    <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Don't have an account yet?{' '}
                        <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '700' }}>
                            Register now
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
