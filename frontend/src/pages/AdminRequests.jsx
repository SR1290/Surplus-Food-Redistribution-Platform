import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as adminService from '../services/adminService';
import { useNotification } from '../context/NotificationContext';
import Loading from '../components/Loading';
import { Clock, ArrowLeft, Building2, Package, CheckCircle2 } from 'lucide-react';

const AdminRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const { showToast } = useNotification();

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const res = await adminService.getAllRequests();
                if (res.success) {
                    setRequests(res.data);
                }
            } catch (error) {
                showToast('Failed to load requests list', 'error');
            } finally {
                setLoading(false);
            }
        };

        fetchRequests();
    }, [showToast]);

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
                    <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Master Food Claim Audit Log</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                        Track food redistribution claims submitted by charities to donors across the platform.
                    </p>
                </div>

                <div className="card" style={{ overflowX: 'auto' }}>
                    {loading ? (
                        <Loading text="Loading claim logs..." />
                    ) : requests.length === 0 ? (
                        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                            No requests logged yet.
                        </div>
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                            <thead>
                                <tr style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-color)' }}>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Food Item</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Donor Provider</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Recipient NGO</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Quantity Claimed</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Status</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Requested Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {requests.map((r) => (
                                    <tr key={r._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <td style={{ padding: '14px 20px', fontWeight: '700' }}>
                                            {r.donationId?.foodName || 'Food Item'}
                                        </td>
                                        <td style={{ padding: '14px 20px' }}>
                                            {r.donorId?.organizationName || r.donorId?.name} ({r.donorId?.city})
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
                                            {new Date(r.requestedAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminRequests;
