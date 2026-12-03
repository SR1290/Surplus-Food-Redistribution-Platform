import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as adminService from '../services/adminService';
import * as donationService from '../services/donationService';
import { useNotification } from '../context/NotificationContext';
import Loading from '../components/Loading';
import {
    Package,
    Search,
    Trash2,
    ArrowLeft,
    Building2,
    Eye,
    MapPin
} from 'lucide-react';

const AdminDonations = () => {
    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');

    const { showToast } = useNotification();

    const fetchDonations = async () => {
        setLoading(true);
        try {
            const res = await adminService.getAllDonations({
                status: statusFilter !== 'all' ? statusFilter : undefined,
                category: categoryFilter !== 'all' ? categoryFilter : undefined,
                search: search || undefined
            });
            if (res.success) {
                setDonations(res.data);
            }
        } catch (error) {
            showToast('Failed to load donations', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timeout = setTimeout(fetchDonations, 300);
        return () => clearTimeout(timeout);
    }, [search, statusFilter, categoryFilter]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this donation record as administrator?')) {
            try {
                const res = await donationService.deleteDonation(id);
                if (res.success) {
                    showToast('Donation deleted from platform', 'info');
                    fetchDonations();
                }
            } catch (err) {
                showToast(err.message || 'Failed to delete donation', 'error');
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
                    <ArrowLeft size={15} /> Back to Dashboard
                </Link>

                <div style={{ marginBottom: '28px' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Platform Surplus Food Directory</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                        Monitor active, claimed, and fulfilled surplus food listings across all partner organizations.
                    </p>
                </div>

                {/* Filters */}
                <div className="card" style={{ padding: '20px', marginBottom: '24px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: '14px' }} className="admin-don-filter">
                        <div style={{ position: 'relative' }}>
                            <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Search by food name, city..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{ paddingLeft: '40px' }}
                            />
                        </div>

                        <div>
                            <select
                                className="form-select"
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                            >
                                <option value="all">All Categories</option>
                                <option value="Cooked Food">Cooked Food</option>
                                <option value="Bakery">Bakery</option>
                                <option value="Fruits">Fruits</option>
                                <option value="Vegetables">Vegetables</option>
                                <option value="Packaged Food">Packaged Food</option>
                                <option value="Dairy">Dairy</option>
                                <option value="Beverages">Beverages</option>
                            </select>
                        </div>

                        <div>
                            <select
                                className="form-select"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="all">All Statuses</option>
                                <option value="available">Available</option>
                                <option value="requested">Requested</option>
                                <option value="approved">Approved</option>
                                <option value="scheduled">Scheduled</option>
                                <option value="completed">Completed</option>
                                <option value="expired">Expired</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="card" style={{ overflowX: 'auto' }}>
                    {loading ? (
                        <Loading text="Loading food donation records..." />
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                            <thead>
                                <tr style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-color)' }}>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Food Item</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Category</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Donor Provider</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Quantity</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>City</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Status</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {donations.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" style={{ padding: '36px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                            No food donation records found matching criteria.
                                        </td>
                                    </tr>
                                ) : (
                                    donations.map((d) => (
                                        <tr key={d._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '14px 20px', fontWeight: '700' }}>{d.foodName}</td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <span className="badge badge-category">{d.foodCategory}</span>
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                {d.donorId?.organizationName || d.donorId?.name || 'Verified Donor'}
                                            </td>
                                            <td style={{ padding: '14px 20px' }}><strong>{d.quantity}</strong> {d.quantityUnit}</td>
                                            <td style={{ padding: '14px 20px' }}>{d.city}</td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <span className={`badge badge-${d.status}`}>{d.status}</span>
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                    <Link to={`/recipient/food/${d._id}`} className="btn btn-ghost btn-sm" title="View Listing">
                                                        <Eye size={16} />
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(d._id)}
                                                        className="btn btn-ghost btn-sm"
                                                        style={{ color: '#ef4444' }}
                                                        title="Delete Donation Record"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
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
                @media (max-width: 800px) {
                    .admin-don-filter { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
};

export default AdminDonations;
