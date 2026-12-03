import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as adminService from '../services/adminService';
import { useNotification } from '../context/NotificationContext';
import Loading from '../components/Loading';
import {
    Users,
    Search,
    ShieldCheck,
    ShieldAlert,
    Trash2,
    ArrowLeft,
    CheckCircle2,
    XCircle,
    Building2
} from 'lucide-react';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');

    const { showToast } = useNotification();

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await adminService.getAllUsers({
                role: roleFilter !== 'all' ? roleFilter : undefined,
                search: search || undefined
            });
            if (res.success) {
                setUsers(res.data);
            }
        } catch (error) {
            showToast('Failed to load users list', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timeout = setTimeout(fetchUsers, 300);
        return () => clearTimeout(timeout);
    }, [search, roleFilter]);

    const handleToggleVerify = async (id, currentStatus) => {
        try {
            const res = await adminService.toggleVerifyUser(id);
            if (res.success) {
                showToast(`User verification status updated to ${res.data.isVerified}`, 'success');
                fetchUsers();
            }
        } catch (err) {
            showToast(err.message || 'Verification update failed', 'error');
        }
    };

    const handleDeleteUser = async (id, name) => {
        if (window.confirm(`Are you sure you want to permanently delete user "${name}"?`)) {
            try {
                const res = await adminService.deleteUser(id);
                if (res.success) {
                    showToast('User deleted successfully', 'info');
                    fetchUsers();
                }
            } catch (err) {
                showToast(err.message || 'Failed to delete user', 'error');
            }
        }
    };

    return (
        <div style={{ padding: '36px 0 80px', background: 'var(--bg-page)' }}>
            <div className="container">
                <Link to="/admin/dashboard" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--text-muted)',
                    fontSize: '0.88rem',
                    fontWeight: '600',
                    marginBottom: '12px'
                }}>
                    <ArrowLeft size={15} /> Back to Admin Dashboard
                </Link>

                <div style={{ marginBottom: '28px' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Platform User Directory & Moderation</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                        Verify partner NGOs and restaurants, audit accounts, and manage platform permissions.
                    </p>
                </div>

                {/* Filters & Search */}
                <div className="card" style={{ padding: '20px', marginBottom: '24px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '16px' }} className="admin-user-filter">
                        <div style={{ position: 'relative' }}>
                            <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Search by name, email, organization, city..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{ paddingLeft: '40px' }}
                            />
                        </div>

                        <div>
                            <select
                                className="form-select"
                                value={roleFilter}
                                onChange={(e) => setRoleFilter(e.target.value)}
                            >
                                <option value="all">All Roles (Donors, Recipients, Admins)</option>
                                <option value="donor">Donors Only</option>
                                <option value="recipient">Recipients / NGOs Only</option>
                                <option value="admin">Administrators Only</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Users Table */}
                <div className="card" style={{ overflowX: 'auto' }}>
                    {loading ? (
                        <Loading text="Loading user records..." />
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                            <thead>
                                <tr style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-color)' }}>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>User & Organization</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Email</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Role & Type</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>City</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Verification</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" style={{ padding: '36px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                            No user records found matching the query.
                                        </td>
                                    </tr>
                                ) : (
                                    users.map((u) => (
                                        <tr key={u._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '14px 20px' }}>
                                                <div style={{ fontWeight: '700', color: 'var(--text-main)' }}>{u.name}</div>
                                                {u.organizationName && (
                                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                                        {u.organizationName}
                                                    </div>
                                                )}
                                            </td>
                                            <td style={{ padding: '14px 20px', color: 'var(--text-muted)' }}>{u.email}</td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <span style={{
                                                    display: 'inline-block',
                                                    padding: '3px 10px',
                                                    borderRadius: 'var(--radius-full)',
                                                    fontSize: '0.75rem',
                                                    fontWeight: '700',
                                                    textTransform: 'capitalize',
                                                    background: u.role === 'admin' ? '#ede9fe' : u.role === 'donor' ? '#dcfce7' : '#ffedd5',
                                                    color: u.role === 'admin' ? '#7c3aed' : u.role === 'donor' ? '#15803d' : '#ea580c'
                                                }}>
                                                    {u.role} ({u.donorType || u.organizationType || 'Standard'})
                                                </span>
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>{u.city || 'Coimbatore'}</td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <button
                                                    onClick={() => handleToggleVerify(u._id, u.isVerified)}
                                                    style={{
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '4px',
                                                        border: 'none',
                                                        background: 'none',
                                                        cursor: 'pointer',
                                                        fontWeight: '700',
                                                        fontSize: '0.82rem',
                                                        color: u.isVerified ? '#16a34a' : '#ea580c'
                                                    }}
                                                >
                                                    {u.isVerified ? (
                                                        <><CheckCircle2 size={16} /> Verified</>
                                                    ) : (
                                                        <><XCircle size={16} /> Unverified (Click)</>
                                                    )}
                                                </button>
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                {u.role !== 'admin' && (
                                                    <button
                                                        onClick={() => handleDeleteUser(u._id, u.name)}
                                                        className="btn btn-ghost btn-sm"
                                                        style={{ color: '#ef4444' }}
                                                        title="Delete user"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .admin-user-filter { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
};

export default AdminUsers;
