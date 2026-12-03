import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import {
    UtensilsCrossed,
    Bell,
    User,
    LogOut,
    Menu,
    X,
    LayoutDashboard,
    PlusCircle,
    ShoppingBag,
    Calendar,
    Shield,
    CheckCheck
} from 'lucide-react';

const Navbar = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const notifRef = useRef(null);
    const userMenuRef = useRef(null);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (notifRef.current && !notifRef.current.contains(e.target)) {
                setIsNotifOpen(false);
            }
            if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
                setIsUserMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Close mobile menu upon navigation
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getDashboardLink = () => {
        if (!user) return '/login';
        if (user.role === 'admin') return '/admin/dashboard';
        if (user.role === 'donor') return '/donor/dashboard';
        return '/recipient/dashboard';
    };

    return (
        <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 900,
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-sm)'
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '72px'
            }}>
                {/* Brand Logo */}
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
                    <div style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '12px',
                        background: 'var(--primary-gradient)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        boxShadow: '0 4px 10px rgba(22, 163, 74, 0.3)'
                    }}>
                        <UtensilsCrossed size={22} />
                    </div>
                    <div>
                        <span style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.35rem',
                            fontWeight: '800',
                            letterSpacing: '-0.5px',
                            color: 'var(--text-main)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                        }}>
                            FOOD <span style={{ color: 'var(--primary)' }}>CONNECT</span>
                        </span>
                        <span style={{
                            fontSize: '0.65rem',
                            fontWeight: '600',
                            letterSpacing: '1px',
                            textTransform: 'uppercase',
                            color: 'var(--secondary)',
                            display: 'block',
                            marginTop: '-4px'
                        }}>
                            Surplus Food Rescue
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation Links */}
                <nav style={{
                    display: 'none',
                    alignItems: 'center',
                    gap: '24px',
                    margin: '0 auto'
                }} className="desktop-nav">
                    <Link to="/" style={{
                        fontWeight: '600',
                        fontSize: '0.92rem',
                        color: location.pathname === '/' ? 'var(--primary)' : 'var(--text-main)',
                        transition: 'color var(--transition-fast)'
                    }}>Home</Link>

                    <Link to="/recipient/food" style={{
                        fontWeight: '600',
                        fontSize: '0.92rem',
                        color: location.pathname === '/recipient/food' ? 'var(--primary)' : 'var(--text-main)',
                        transition: 'color var(--transition-fast)'
                    }}>Browse Surplus Food</Link>

                    <Link to="/about" style={{
                        fontWeight: '600',
                        fontSize: '0.92rem',
                        color: location.pathname === '/about' ? 'var(--primary)' : 'var(--text-main)',
                        transition: 'color var(--transition-fast)'
                    }}>About Mission</Link>

                    {isAuthenticated && (
                        <Link to={getDashboardLink()} style={{
                            fontWeight: '600',
                            fontSize: '0.92rem',
                            color: location.pathname.includes('dashboard') ? 'var(--primary)' : 'var(--text-main)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px'
                        }}>
                            <LayoutDashboard size={16} /> Dashboard
                        </Link>
                    )}
                </nav>

                {/* Right Action Icons & User Menu */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {isAuthenticated ? (
                        <>
                            {/* Notification Bell with Dropdown */}
                            <div style={{ position: 'relative' }} ref={notifRef}>
                                <button
                                    onClick={() => setIsNotifOpen(!isNotifOpen)}
                                    className="btn btn-ghost"
                                    style={{
                                        position: 'relative',
                                        padding: '8px',
                                        borderRadius: '50%',
                                        width: '40px',
                                        height: '40px'
                                    }}
                                    aria-label="Notifications"
                                >
                                    <Bell size={20} />
                                    {unreadCount > 0 && (
                                        <span style={{
                                            position: 'absolute',
                                            top: '4px',
                                            right: '4px',
                                            width: '18px',
                                            height: '18px',
                                            borderRadius: '50%',
                                            background: '#ef4444',
                                            color: '#fff',
                                            fontSize: '0.68rem',
                                            fontWeight: '700',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            border: '2px solid #fff'
                                        }}>
                                            {unreadCount > 9 ? '9+' : unreadCount}
                                        </span>
                                    )}
                                </button>

                                {/* Notification Dropdown Popup */}
                                {isNotifOpen && (
                                    <div style={{
                                        position: 'absolute',
                                        right: 0,
                                        top: '48px',
                                        width: '320px',
                                        background: '#fff',
                                        borderRadius: 'var(--radius-lg)',
                                        boxShadow: 'var(--shadow-xl)',
                                        border: '1px solid var(--border-color)',
                                        overflow: 'hidden',
                                        animation: 'slideUp 0.2s ease',
                                        zIndex: 1000
                                    }}>
                                        <div style={{
                                            padding: '12px 16px',
                                            borderBottom: '1px solid var(--border-color)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            background: 'var(--bg-subtle)'
                                        }}>
                                            <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>Notifications</span>
                                            {unreadCount > 0 && (
                                                <button
                                                    onClick={markAllAsRead}
                                                    style={{
                                                        background: 'none',
                                                        border: 'none',
                                                        color: 'var(--primary)',
                                                        fontSize: '0.78rem',
                                                        fontWeight: '600',
                                                        cursor: 'pointer',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '4px'
                                                    }}
                                                >
                                                    <CheckCheck size={14} /> Mark all read
                                                </button>
                                            )}
                                        </div>

                                        <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                            {notifications.length === 0 ? (
                                                <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                                    No notifications yet
                                                </div>
                                            ) : (
                                                notifications.map((n) => (
                                                    <div
                                                        key={n._id}
                                                        onClick={() => {
                                                            markAsRead(n._id);
                                                            if (n.link) navigate(n.link);
                                                            setIsNotifOpen(false);
                                                        }}
                                                        style={{
                                                            padding: '12px 16px',
                                                            borderBottom: '1px solid var(--border-color)',
                                                            backgroundColor: n.isRead ? '#fff' : 'var(--primary-light)',
                                                            cursor: 'pointer',
                                                            transition: 'background var(--transition-fast)'
                                                        }}
                                                    >
                                                        <div style={{ fontWeight: '600', fontSize: '0.85rem', color: 'var(--text-main)' }}>
                                                            {n.title}
                                                        </div>
                                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                                                            {n.message}
                                                        </div>
                                                        <div style={{ fontSize: '0.7rem', color: 'var(--text-subtle)', marginTop: '4px' }}>
                                                            {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* User Profile Dropdown */}
                            <div style={{ position: 'relative' }} ref={userMenuRef}>
                                <button
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        background: 'var(--bg-subtle)',
                                        border: '1px solid var(--border-color)',
                                        padding: '6px 12px',
                                        borderRadius: 'var(--radius-full)',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <div style={{
                                        width: '28px',
                                        height: '28px',
                                        borderRadius: '50%',
                                        background: user.role === 'admin' ? '#7c3aed' : user.role === 'donor' ? 'var(--primary)' : 'var(--secondary)',
                                        color: '#fff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: '0.8rem',
                                        fontWeight: '700'
                                    }}>
                                        {user.name?.charAt(0).toUpperCase()}
                                    </div>
                                    <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-main)' }} className="user-nav-name">
                                        {user.name?.split(' ')[0]}
                                    </span>
                                </button>

                                {isUserMenuOpen && (
                                    <div style={{
                                        position: 'absolute',
                                        right: 0,
                                        top: '48px',
                                        width: '220px',
                                        background: '#fff',
                                        borderRadius: 'var(--radius-md)',
                                        boxShadow: 'var(--shadow-lg)',
                                        border: '1px solid var(--border-color)',
                                        overflow: 'hidden',
                                        zIndex: 1000,
                                        padding: '8px'
                                    }}>
                                        <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border-color)' }}>
                                            <div style={{ fontWeight: '700', fontSize: '0.88rem' }}>{user.name}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                                                {user.role} {user.organizationName ? `• ${user.organizationName}` : ''}
                                            </div>
                                        </div>

                                        <Link
                                            to={getDashboardLink()}
                                            onClick={() => setIsUserMenuOpen(false)}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                padding: '8px 12px',
                                                fontSize: '0.88rem',
                                                color: 'var(--text-main)',
                                                borderRadius: 'var(--radius-sm)',
                                                marginTop: '4px'
                                            }}
                                            className="dropdown-item"
                                        >
                                            <LayoutDashboard size={16} /> Dashboard
                                        </Link>

                                        <Link
                                            to="/profile"
                                            onClick={() => setIsUserMenuOpen(false)}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                padding: '8px 12px',
                                                fontSize: '0.88rem',
                                                color: 'var(--text-main)',
                                                borderRadius: 'var(--radius-sm)'
                                            }}
                                            className="dropdown-item"
                                        >
                                            <User size={16} /> My Profile
                                        </Link>

                                        {user.role === 'donor' && (
                                            <Link
                                                to="/donor/donations/create"
                                                onClick={() => setIsUserMenuOpen(false)}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '8px',
                                                    padding: '8px 12px',
                                                    fontSize: '0.88rem',
                                                    color: 'var(--primary)',
                                                    fontWeight: '600'
                                                }}
                                                className="dropdown-item"
                                            >
                                                <PlusCircle size={16} /> + Donate Food
                                            </Link>
                                        )}

                                        <button
                                            onClick={handleLogout}
                                            style={{
                                                width: '100%',
                                                textAlign: 'left',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                padding: '8px 12px',
                                                fontSize: '0.88rem',
                                                color: '#ef4444',
                                                background: 'none',
                                                border: 'none',
                                                cursor: 'pointer',
                                                borderRadius: 'var(--radius-sm)',
                                                marginTop: '4px',
                                                borderTop: '1px solid var(--border-color)'
                                            }}
                                        >
                                            <LogOut size={16} /> Log Out
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Link to="/login" className="btn btn-outline btn-sm">
                                Log In
                            </Link>
                            <Link to="/register" className="btn btn-primary btn-sm">
                                Register
                            </Link>
                        </div>
                    )}

                    {/* Mobile Hamburger Menu Toggle */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="btn btn-ghost btn-sm mobile-menu-btn"
                        style={{ display: 'none', padding: '6px' }}
                        aria-label="Toggle Navigation"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            {isMenuOpen && (
                <div style={{
                    background: '#fff',
                    borderTop: '1px solid var(--border-color)',
                    padding: '16px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                }}>
                    <Link to="/" style={{ padding: '8px 0', fontWeight: '600' }}>Home</Link>
                    <Link to="/recipient/food" style={{ padding: '8px 0', fontWeight: '600' }}>Browse Surplus Food</Link>
                    <Link to="/about" style={{ padding: '8px 0', fontWeight: '600' }}>About Mission</Link>
                    {isAuthenticated ? (
                        <>
                            <Link to={getDashboardLink()} style={{ padding: '8px 0', fontWeight: '600', color: 'var(--primary)' }}>
                                Go to Dashboard
                            </Link>
                            <Link to="/profile" style={{ padding: '8px 0', fontWeight: '600' }}>
                                My Profile
                            </Link>
                            <button
                                onClick={handleLogout}
                                style={{
                                    textAlign: 'left',
                                    padding: '8px 0',
                                    color: '#ef4444',
                                    background: 'none',
                                    border: 'none',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                }}
                            >
                                Log Out
                            </button>
                        </>
                    ) : (
                        <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                            <Link to="/login" className="btn btn-outline" style={{ flex: 1 }}>Log In</Link>
                            <Link to="/register" className="btn btn-primary" style={{ flex: 1 }}>Register</Link>
                        </div>
                    )}
                </div>
            )}

            <style>{`
                @media (min-width: 769px) {
                    .desktop-nav { display: flex !important; }
                }
                @media (max-width: 768px) {
                    .mobile-menu-btn { display: flex !important; }
                    .user-nav-name { display: none; }
                }
                .dropdown-item:hover {
                    background-color: var(--bg-subtle);
                }
            `}</style>
        </header>
    );
};

export default Navbar;
