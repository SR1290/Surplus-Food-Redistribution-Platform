import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { UtensilsCrossed, User, Mail, Lock, Phone, MapPin, Building, ArrowRight, Utensils, HeartHandshake } from 'lucide-react';

const Register = () => {
    const [role, setRole] = useState('donor'); // 'donor' or 'recipient'
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        city: 'Coimbatore',
        organizationName: '',
        organizationType: 'Orphanage',
        donorType: 'Restaurant'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { register } = useAuth();
    const { showToast } = useNotification();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        setLoading(true);
        try {
            const userPayload = { ...formData, role };
            const registeredUser = await register(userPayload);
            showToast('Account registered successfully! Welcome to Food Connect 🎉', 'success');

            if (registeredUser.role === 'donor') {
                navigate('/donor/dashboard', { replace: true });
            } else {
                navigate('/recipient/dashboard', { replace: true });
            }
        } catch (err) {
            setError(err.message || 'Registration failed. Please check your details.');
        } finally {
            setLoading(false);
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
            <div style={{ maxWidth: '580px', width: '100%' }}>
                <div className="card" style={{ padding: '36px', boxShadow: 'var(--shadow-xl)' }}>
                    {/* Header */}
                    <div style={{ textAlign: 'center', marginBottom: '24px' }}>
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
                        <h2 style={{ fontSize: '1.75rem', fontWeight: '800' }}>Create Food Connect Account</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
                            Join our verified food rescue and distribution network
                        </p>
                    </div>

                    {/* Role Selection Tabs */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '10px',
                        background: 'var(--bg-subtle)',
                        padding: '6px',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: '24px'
                    }}>
                        <button
                            type="button"
                            onClick={() => setRole('donor')}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                padding: '10px',
                                borderRadius: 'var(--radius-sm)',
                                border: 'none',
                                fontWeight: '700',
                                fontSize: '0.92rem',
                                cursor: 'pointer',
                                background: role === 'donor' ? '#ffffff' : 'transparent',
                                color: role === 'donor' ? 'var(--primary)' : 'var(--text-muted)',
                                boxShadow: role === 'donor' ? 'var(--shadow-sm)' : 'none',
                                transition: 'all var(--transition-fast)'
                            }}
                        >
                            <Utensils size={18} /> I Want to Donate Food
                        </button>

                        <button
                            type="button"
                            onClick={() => setRole('recipient')}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                padding: '10px',
                                borderRadius: 'var(--radius-sm)',
                                border: 'none',
                                fontWeight: '700',
                                fontSize: '0.92rem',
                                cursor: 'pointer',
                                background: role === 'recipient' ? '#ffffff' : 'transparent',
                                color: role === 'recipient' ? 'var(--secondary)' : 'var(--text-muted)',
                                boxShadow: role === 'recipient' ? 'var(--shadow-sm)' : 'none',
                                transition: 'all var(--transition-fast)'
                            }}
                        >
                            <HeartHandshake size={18} /> I am a Food Recipient / NGO
                        </button>
                    </div>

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

                    {/* Registration Form */}
                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                            <div className="form-group">
                                <label className="form-label">
                                    <User size={15} /> Contact Person Name *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-input"
                                    placeholder="Your Full Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    <Mail size={15} /> Email Address *
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input"
                                    placeholder="name@domain.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                            <div className="form-group">
                                <label className="form-label">
                                    <Lock size={15} /> Password *
                                </label>
                                <input
                                    type="password"
                                    name="password"
                                    className="form-input"
                                    placeholder="At least 6 characters"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    <Phone size={15} /> Phone Number
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    className="form-input"
                                    placeholder="+91 98765 43210"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Organization & Category Specific Fields */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                            <div className="form-group">
                                <label className="form-label">
                                    <Building size={15} /> Organization Name
                                </label>
                                <input
                                    type="text"
                                    name="organizationName"
                                    className="form-input"
                                    placeholder={role === 'donor' ? 'e.g. Annapoorna Restaurant' : 'e.g. Anbu Illam Orphanage'}
                                    value={formData.organizationName}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    {role === 'donor' ? 'Donor Category' : 'Organization Type'}
                                </label>
                                {role === 'donor' ? (
                                    <select
                                        name="donorType"
                                        className="form-select"
                                        value={formData.donorType}
                                        onChange={handleChange}
                                    >
                                        <option value="Restaurant">Restaurant</option>
                                        <option value="Hotel">Hotel / Resort</option>
                                        <option value="Supermarket">Supermarket / Grocery</option>
                                        <option value="Event Organizer">Event / Wedding Caterer</option>
                                        <option value="Household">Individual / Household</option>
                                        <option value="Bakery">Bakery / Confectionery</option>
                                        <option value="Other">Other Food Provider</option>
                                    </select>
                                ) : (
                                    <select
                                        name="organizationType"
                                        className="form-select"
                                        value={formData.organizationType}
                                        onChange={handleChange}
                                    >
                                        <option value="Orphanage">Children's Home / Orphanage</option>
                                        <option value="Charity Trust">Charity Trust / NGO</option>
                                        <option value="Old Age Home">Old Age Shelter</option>
                                        <option value="Community Kitchen">Community Kitchen</option>
                                        <option value="Shelter Home">Night Shelter / Care Home</option>
                                        <option value="Individual">Community Volunteer</option>
                                    </select>
                                )}
                            </div>
                        </div>

                        {/* Location Details */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '14px' }}>
                            <div className="form-group">
                                <label className="form-label">
                                    <MapPin size={15} /> Street Address
                                </label>
                                <input
                                    type="text"
                                    name="address"
                                    className="form-input"
                                    placeholder="Street, Area, Landmark"
                                    value={formData.address}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Regional City</label>
                                <select
                                    name="city"
                                    className="form-select"
                                    value={formData.city}
                                    onChange={handleChange}
                                >
                                    <option value="Coimbatore">Coimbatore</option>
                                    <option value="Chennai">Chennai</option>
                                    <option value="Tiruppur">Tiruppur</option>
                                    <option value="Salem">Salem</option>
                                    <option value="Erode">Erode</option>
                                    <option value="Madurai">Madurai</option>
                                    <option value="Trichy">Trichy</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%', padding: '12px', fontSize: '1rem', marginTop: '12px' }}
                            disabled={loading}
                        >
                            {loading ? 'Creating Account...' : `Register as ${role === 'donor' ? 'Donor' : 'Recipient'}`} <ArrowRight size={16} />
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '700' }}>
                            Sign in
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
