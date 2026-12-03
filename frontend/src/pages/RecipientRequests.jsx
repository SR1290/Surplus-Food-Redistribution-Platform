import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as requestService from '../services/requestService';
import { useNotification } from '../context/NotificationContext';
import Loading from '../components/Loading';
import {
    Clock,
    CheckCircle2,
    XCircle,
    ArrowLeft,
    Building2,
    Package,
    Calendar,
    ArrowRight
} from 'lucide-react';

const RecipientRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const { showToast } = useNotification();

    const fetchRequests = async () => {
        try {
            const res = await requestService.getMyRequests();
            if (res.success) {
                setRequests(res.data);
            }
        } catch (error) {
            showToast('Failed to load your food requests', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleCancel = async (id) => {
        if (window.confirm('Are you sure you want to cancel this food request?')) {
            try {
                const res = await requestService.cancelRequest(id);
                if (res.success) {
                    showToast('Request cancelled successfully', 'info');
                    fetchRequests();
                }
            } catch (err) {
                showToast(err.message || 'Failed to cancel request', 'error');
            }
        }
    };

    if (loading) return <Loading text="Loading your submitted food claims..." />;

    return (
        <div style={{ padding: '36px 0 80px', background: 'var(--bg-page)' }}>
            <div className="container">
                <Link to="/recipient/dashboard" style={{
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

                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    marginBottom: '28px'
                }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>My Food Requests & Claims</h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                            Track approvals, pickup status, and collection history for your claims.
                        </p>
                    </div>

                    <Link to="/recipient/food" className="btn btn-primary">
                        Browse More Food
                    </Link>
                </div>

                {requests.length === 0 ? (
                    <div className="card" style={{ padding: '60px 20px', textAlign: 'center' }}>
                        <Clock size={40} color="var(--text-muted)" style={{ marginBottom: '16px' }} />
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>No Food Requests Submitted</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '400px', margin: '8px auto 20px' }}>
                            Explore active surplus food listings across Tamil Nadu and claim meals for your community.
                        </p>
                        <Link to="/recipient/food" className="btn btn-secondary btn-sm">
                            Browse Surplus Food
                        </Link>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {requests.map((req) => (
                            <div key={req._id} className="card" style={{ padding: '24px' }}>
                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    alignItems: 'flex-start',
                                    justifyContent: 'space-between',
                                    gap: '16px'
                                }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                                            <span className={`badge badge-${req.status}`}>{req.status}</span>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                                Submitted on {new Date(req.requestedAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                                            </span>
                                        </div>

                                        <h3 style={{ fontSize: '1.25rem', fontWeight: '800' }}>
                                            {req.donationId?.foodName || 'Surplus Item'}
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
                                                <span>Donor: <strong>{req.donorId?.organizationName || req.donorId?.name}</strong> ({req.donorId?.city})</span>
                                            </div>

                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                <Package size={16} color="var(--secondary)" />
                                                <span>Claimed: <strong>{req.requestedQuantity}</strong> {req.quantityUnit}</span>
                                            </div>
                                        </div>

                                        {req.message && (
                                            <div style={{
                                                marginTop: '12px',
                                                padding: '8px 12px',
                                                background: 'var(--bg-subtle)',
                                                borderRadius: 'var(--radius-md)',
                                                fontSize: '0.85rem',
                                                color: 'var(--text-main)'
                                            }}>
                                                Note sent: "{req.message}"
                                            </div>
                                        )}
                                    </div>

                                    {/* Action Links */}
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        {req.status === 'approved' && (
                                            <Link to="/recipient/pickups" className="btn btn-primary btn-sm">
                                                <Calendar size={15} /> Go to Pickup Schedule <ArrowRight size={14} />
                                            </Link>
                                        )}

                                        {req.status === 'pending' && (
                                            <button
                                                onClick={() => handleCancel(req._id)}
                                                className="btn btn-outline btn-sm"
                                                style={{ color: '#ef4444', borderColor: '#fca5a5' }}
                                            >
                                                Cancel Claim
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default RecipientRequests;
