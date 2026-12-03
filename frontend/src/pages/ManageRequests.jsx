import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as requestService from '../services/requestService';
import { useNotification } from '../context/NotificationContext';
import Loading from '../components/Loading';
import {
    Users,
    CheckCircle2,
    XCircle,
    ArrowLeft,
    Clock,
    Phone,
    MapPin,
    Package,
    Building2,
    ShieldCheck
} from 'lucide-react';

const ManageRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const { showToast } = useNotification();

    const fetchRequests = async () => {
        try {
            const res = await requestService.getReceivedRequests();
            if (res.success) {
                setRequests(res.data);
            }
        } catch (error) {
            showToast('Failed to fetch incoming requests', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleApprove = async (id) => {
        try {
            const res = await requestService.approveRequest(id);
            if (res.success) {
                showToast('Food claim approved! Pickup schedule created 🎉', 'success');
                fetchRequests();
            }
        } catch (err) {
            showToast(err.message || 'Approval failed', 'error');
        }
    };

    const handleReject = async (id) => {
        const reason = window.prompt('Optional rejection reason (or leave blank):');
        if (reason !== null) {
            try {
                const res = await requestService.rejectRequest(id, reason);
                if (res.success) {
                    showToast('Request rejected', 'info');
                    fetchRequests();
                }
            } catch (err) {
                showToast(err.message || 'Failed to reject request', 'error');
            }
        }
    };

    if (loading) return <Loading text="Loading incoming recipient requests..." />;

    const pendingRequests = requests.filter((r) => r.status === 'pending');
    const pastRequests = requests.filter((r) => r.status !== 'pending');

    return (
        <div style={{ padding: '36px 0 80px', background: 'var(--bg-page)' }}>
            <div className="container">
                <Link to="/donor/dashboard" style={{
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
                    <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Incoming Food Requests & Claims</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                        Review claims from verified NGOs, orphanages, and community shelters wanting to collect your surplus food.
                    </p>
                </div>

                {/* Active Pending Requests */}
                <div style={{ marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Clock size={20} color="var(--secondary)" /> Pending Awaiting Approval ({pendingRequests.length})
                    </h2>

                    {pendingRequests.length === 0 ? (
                        <div className="card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                            No pending requests at the moment. When a recipient claims your food, it will appear here.
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {pendingRequests.map((req) => (
                                <div key={req._id} className="card" style={{ padding: '24px', borderLeft: '5px solid var(--secondary)' }}>
                                    <div style={{
                                        display: 'flex',
                                        flexWrap: 'wrap',
                                        alignItems: 'flex-start',
                                        justifyContent: 'space-between',
                                        gap: '16px'
                                    }}>
                                        <div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                                                <span className="badge badge-requested">Pending Decision</span>
                                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                                    Requested on {new Date(req.requestedAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                                                </span>
                                            </div>

                                            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)' }}>
                                                {req.donationId?.foodName || 'Surplus Food'}
                                            </h3>

                                            <div style={{
                                                display: 'flex',
                                                flexWrap: 'wrap',
                                                gap: '16px',
                                                marginTop: '12px',
                                                fontSize: '0.88rem',
                                                color: 'var(--text-muted)'
                                            }}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                    <Building2 size={16} color="var(--primary)" />
                                                    <strong>{req.recipientId?.organizationName || req.recipientId?.name}</strong>
                                                    <span style={{ fontSize: '0.78rem', background: '#f1f5f9', padding: '2px 8px', borderRadius: 'var(--radius-full)' }}>
                                                        {req.recipientId?.organizationType || 'Recipient'}
                                                    </span>
                                                </div>

                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                    <Package size={16} color="var(--secondary)" />
                                                    <span>Claimed Quantity: <strong>{req.requestedQuantity}</strong> {req.quantityUnit}</span>
                                                </div>

                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                    <MapPin size={16} color="#2563eb" />
                                                    <span>{req.recipientId?.city || 'Tamil Nadu'}</span>
                                                </div>

                                                {req.recipientId?.phone && (
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        <Phone size={16} color="#16a34a" />
                                                        <span>{req.recipientId.phone}</span>
                                                    </div>
                                                )}
                                            </div>

                                            {req.message && (
                                                <div style={{
                                                    marginTop: '14px',
                                                    padding: '10px 14px',
                                                    background: 'var(--bg-subtle)',
                                                    borderRadius: 'var(--radius-md)',
                                                    fontSize: '0.85rem',
                                                    color: 'var(--text-main)',
                                                    fontStyle: 'italic'
                                                }}>
                                                    "{req.message}"
                                                </div>
                                            )}
                                        </div>

                                        {/* Action buttons */}
                                        <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
                                            <button
                                                onClick={() => handleApprove(req._id)}
                                                className="btn btn-primary"
                                            >
                                                <CheckCircle2 size={16} /> Approve & Schedule Pickup
                                            </button>
                                            <button
                                                onClick={() => handleReject(req._id)}
                                                className="btn btn-outline"
                                                style={{ color: '#ef4444', borderColor: '#fca5a5' }}
                                            >
                                                <XCircle size={16} /> Reject
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Past Requests History */}
                <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '16px' }}>
                        Processed Claim History ({pastRequests.length})
                    </h2>

                    {pastRequests.length === 0 ? (
                        <div className="card" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
                            No past processed claims yet.
                        </div>
                    ) : (
                        <div className="card" style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-color)' }}>
                                        <th style={{ padding: '14px 20px', fontWeight: '600' }}>Food Item</th>
                                        <th style={{ padding: '14px 20px', fontWeight: '600' }}>Recipient Partner</th>
                                        <th style={{ padding: '14px 20px', fontWeight: '600' }}>Quantity</th>
                                        <th style={{ padding: '14px 20px', fontWeight: '600' }}>Status</th>
                                        <th style={{ padding: '14px 20px', fontWeight: '600' }}>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pastRequests.map((r) => (
                                        <tr key={r._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '14px 20px', fontWeight: '600' }}>
                                                {r.donationId?.foodName || 'Surplus Item'}
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                {r.recipientId?.organizationName || r.recipientId?.name} ({r.recipientId?.city})
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <strong>{r.requestedQuantity}</strong> {r.quantityUnit}
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <span className={`badge badge-${r.status}`}>{r.status}</span>
                                            </td>
                                            <td style={{ padding: '14px 20px', color: 'var(--text-muted)' }}>
                                                {new Date(r.requestedAt).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManageRequests;
