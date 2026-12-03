import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import * as authService from '../services/authService';
import Loading from '../components/Loading';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Building2,
    ShieldCheck,
    Lock,
    Save,
    KeyRound,
    Award
} from 'lucide-react';

const Profile = () => {
    const { user, updateUser } = useAuth();
    const { showToast } = useNotification();

    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);

    // Profile form
    const [profileForm, setProfileForm] = useState({
        name: '',
        phone: '',
        address: '',
        city: 'Coimbatore',
        organizationName: '',
        organizationType: '',
        donorType: ''
    });
    const [profileLoading, setProfileLoading] = useState(false);

    // Password form
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [passwordLoading, setPasswordLoading] = useState(false);

    useEffect(() => {
        const fetchProfileData = async () => {
            try {
                const res = await authService.getProfile();
                if (res.success) {
                    const u = res.data.user;
                    setProfileForm({
                        name: u.name || '',
                        phone: u.phone || '',
                        address: u.address || '',
                        city: u.city || 'Coimbatore',
                        organizationName: u.organizationName || '',
                        organizationType: u.organizationType || '',
                        donorType: u.donorType || ''
                    });
                    setStats(res.data.stats || {});
                }
            } catch (error) {
                showToast('Failed to load profile data', 'error');
            } finally {
                setLoading(false);
            }
        };

        fetchProfileData();
    }, [showToast]);

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setProfileLoading(true);
        try {
            const res = await authService.updateProfile(profileForm);
            if (res.success) {
                updateUser(res.data);
                showToast('Profile updated successfully! ✨', 'success');
            }
        } catch (err) {
            showToast(err.message || 'Profile update failed', 'error');
        } finally {
            setProfileLoading(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            showToast('New passwords do not match', 'error');
            return;
        }

        if (passwordForm.newPassword.length < 6) {
            showToast('New password must be at least 6 characters', 'error');
            return;
        }

        setPasswordLoading(true);
        try {
            const res = await authService.changePassword({
                currentPassword: passwordForm.currentPassword,
                newPassword: passwordForm.newPassword
            });
            if (res.success) {
                showToast('Password changed successfully! 🔒', 'success');
                setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
            }
        } catch (err) {
            showToast(err.message || 'Password change failed', 'error');
        } finally {
            setPasswordLoading(false);
        }
    };

    if (loading) return <Loading text="Loading user profile..." />;

    return (
        <div style={{ padding: '36px 0 80px', background: 'var(--bg-page)' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <div style={{ marginBottom: '28px' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Organization Profile & Settings</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                        Manage contact details, regional operating hub, and account security.
                    </p>
                </div>

                {/* Profile Overview Card */}
                <div className="card" style={{ padding: '28px', marginBottom: '32px', background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                            <div style={{
                                width: '64px',
                                height: '64px',
                                borderRadius: '50%',
                                background: user?.role === 'admin' ? '#7c3aed' : user?.role === 'donor' ? 'var(--primary)' : 'var(--secondary)',
                                color: '#ffffff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.8rem',
                                fontWeight: '800',
                                boxShadow: 'var(--shadow-md)'
                            }}>
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>

                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <h2 style={{ fontSize: '1.4rem', fontWeight: '800' }}>{user?.name}</h2>
                                    {user?.isVerified && (
                                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#16a34a', fontSize: '0.8rem', fontWeight: '700' }}>
                                            <ShieldCheck size={16} /> Verified Partner
                                        </div>
                                    )}
                                </div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                                    {user?.email} • <strong style={{ textTransform: 'capitalize' }}>{user?.role} Account</strong>
                                </div>
                            </div>
                        </div>

                        {/* Summary Badges */}
                        <div style={{ display: 'flex', gap: '16px' }}>
                            {user?.role === 'donor' && (
                                <>
                                    <div style={{ textAlign: 'center', padding: '10px 16px', background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                        <div style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--primary)' }}>{stats.totalDonations || 0}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Listed</div>
                                    </div>
                                    <div style={{ textAlign: 'center', padding: '10px 16px', background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                        <div style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--secondary)' }}>{stats.completedDonations || 0}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Completed</div>
                                    </div>
                                </>
                            )}

                            {user?.role === 'recipient' && (
                                <>
                                    <div style={{ textAlign: 'center', padding: '10px 16px', background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                        <div style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--primary)' }}>{stats.totalRequests || 0}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Claims</div>
                                    </div>
                                    <div style={{ textAlign: 'center', padding: '10px 16px', background: '#ffffff', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                                        <div style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--secondary)' }}>{stats.completedPickups || 0}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Pickups</div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Edit Profile Details Form */}
                <div className="card" style={{ padding: '32px', marginBottom: '32px' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Building2 size={20} color="var(--primary)" /> Organization & Contact Details
                    </h3>

                    <form onSubmit={handleProfileSubmit}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label className="form-label">Contact Person Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={profileForm.name}
                                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Phone Number</label>
                                <input
                                    type="tel"
                                    className="form-input"
                                    value={profileForm.phone}
                                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label className="form-label">Organization Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={profileForm.organizationName}
                                    onChange={(e) => setProfileForm({ ...profileForm, organizationName: e.target.value })}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Regional Operating City</label>
                                <select
                                    className="form-select"
                                    value={profileForm.city}
                                    onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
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

                        <div className="form-group">
                            <label className="form-label">Street Address & Landmark</label>
                            <input
                                type="text"
                                className="form-input"
                                value={profileForm.address}
                                onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={profileLoading}
                            style={{ marginTop: '8px' }}
                        >
                            <Save size={16} /> {profileLoading ? 'Saving...' : 'Save Profile Changes'}
                        </button>
                    </form>
                </div>

                {/* Change Password Form */}
                <div className="card" style={{ padding: '32px' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Lock size={20} color="var(--secondary)" /> Change Password
                    </h3>

                    <form onSubmit={handlePasswordSubmit}>
                        <div className="form-group">
                            <label className="form-label">Current Password</label>
                            <input
                                type="password"
                                className="form-input"
                                value={passwordForm.currentPassword}
                                onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                                required
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label className="form-label">New Password</label>
                                <input
                                    type="password"
                                    className="form-input"
                                    value={passwordForm.newPassword}
                                    onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Confirm New Password</label>
                                <input
                                    type="password"
                                    className="form-input"
                                    value={passwordForm.confirmPassword}
                                    onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-secondary"
                            disabled={passwordLoading}
                            style={{ marginTop: '8px' }}
                        >
                            <KeyRound size={16} /> {passwordLoading ? 'Updating Password...' : 'Update Password'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
