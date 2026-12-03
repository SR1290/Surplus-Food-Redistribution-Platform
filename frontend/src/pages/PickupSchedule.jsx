import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as pickupService from '../services/pickupService';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import Loading from '../components/Loading';
import confetti from 'canvas-confetti';
import {
    Calendar,
    Clock,
    MapPin,
    Building2,
    Phone,
    CheckCircle2,
    ArrowLeft,
    ShieldCheck,
    Truck,
    KeyRound
} from 'lucide-react';

const PickupSchedule = () => {
    const { user } = useAuth();
    const { showToast } = useNotification();

    const [pickups, setPickups] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPickups = async () => {
        try {
            const res = await pickupService.getMyPickups();
            if (res.success) {
                setPickups(res.data);
            }
        } catch (error) {
            showToast('Failed to load pickup schedules', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPickups();
    }, []);

    const handleCompletePickup = async (id) => {
        try {
            const res = await pickupService.completePickup(id);
            if (res.success) {
                // Trigger celebratory confetti effect
                confetti({
                    particleCount: 80,
                    spread: 70,
                    origin: { y: 0.6 }
                });

                showToast('Food pickup marked completed! Thank you for reducing waste 🎉', 'success');
                fetchPickups();
            }
        } catch (err) {
            showToast(err.message || 'Failed to complete pickup', 'error');
        }
    };

    if (loading) return <Loading text="Loading pickup schedules..." />;

    const activePickups = pickups.filter((p) => p.status !== 'completed' && p.status !== 'cancelled');
    const completedPickups = pickups.filter((p) => p.status === 'completed');

    const isDonor = user?.role === 'donor';

    return (
        <div style={{ padding: '36px 0 80px', background: 'var(--bg-page)' }}>
            <div className="container">
                <Link
                    to={isDonor ? '/donor/dashboard' : '/recipient/dashboard'}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: 'var(--text-muted)',
                        fontSize: '0.88rem',
                        fontWeight: '600',
                        marginBottom: '12px'
                    }}
                >
                    <ArrowLeft size={15} /> Back to Dashboard
                </Link>

                <div style={{ marginBottom: '28px' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>Pickup & Collection Coordination</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                        Coordinate handover times, addresses, and track successful food collections.
                    </p>
                </div>

                {/* Active Pickups */}
                <div style={{ marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Truck size={20} color="var(--primary)" /> Active Scheduled Pickups ({activePickups.length})
                    </h2>

                    {activePickups.length === 0 ? (
                        <div className="card" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                            No active pickups scheduled right now. When food requests are approved, pickup coordination appears here.
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '20px' }}>
                            {activePickups.map((pickup) => {
                                const counterpart = isDonor ? pickup.recipientId : pickup.donorId;
                                return (
                                    <div key={pickup._id} className="card" style={{ padding: '24px', borderTop: '4px solid var(--primary)' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                            <span className="badge badge-scheduled">● Scheduled</span>
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                                background: '#f1f5f9',
                                                padding: '4px 10px',
                                                borderRadius: 'var(--radius-full)',
                                                fontSize: '0.78rem',
                                                fontWeight: '700'
                                            }}>
                                                <KeyRound size={13} color="var(--primary)" />
                                                <span>Code: <strong>{pickup.verificationCode || '123456'}</strong></span>
                                            </div>
                                        </div>

                                        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '14px' }}>
                                            {pickup.donationId?.foodName || 'Food Donation'}
                                        </h3>

                                        {/* Timing and Location */}
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', color: 'var(--text-main)', marginBottom: '18px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <Calendar size={16} color="var(--primary)" />
                                                <span>Date: <strong>{new Date(pickup.pickupDate).toLocaleDateString()}</strong></span>
                                            </div>

                                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                                <Clock size={16} color="var(--secondary)" />
                                                <span>Time Slot: <strong>{pickup.pickupTime}</strong></span>
                                            </div>

                                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                                                <MapPin size={16} color="#2563eb" style={{ flexShrink: 0, marginTop: '2px' }} />
                                                <span>Address: <strong>{pickup.pickupAddress}</strong></span>
                                            </div>
                                        </div>

                                        {/* Counterpart Contact */}
                                        <div style={{
                                            padding: '12px 16px',
                                            background: 'var(--bg-subtle)',
                                            borderRadius: 'var(--radius-md)',
                                            fontSize: '0.85rem',
                                            marginBottom: '20px'
                                        }}>
                                            <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                                                {isDonor ? 'RECIPIENT CONTACT' : 'DONOR CONTACT'}
                                            </div>
                                            <div style={{ fontWeight: '700', fontSize: '0.95rem', marginTop: '2px' }}>
                                                {counterpart?.organizationName || counterpart?.name}
                                            </div>
                                            {counterpart?.phone && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px', color: 'var(--text-muted)' }}>
                                                    <Phone size={14} color="var(--primary)" /> {counterpart.phone}
                                                </div>
                                            )}
                                        </div>

                                        {/* Complete Button */}
                                        <button
                                            onClick={() => handleCompletePickup(pickup._id)}
                                            className="btn btn-primary"
                                            style={{ width: '100%' }}
                                        >
                                            <CheckCircle2 size={16} /> Mark Collection Completed
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Completed Pickups */}
                <div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '16px' }}>
                        Completed Redistribution History ({completedPickups.length})
                    </h2>

                    {completedPickups.length === 0 ? (
                        <div className="card" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
                            No completed collections recorded yet.
                        </div>
                    ) : (
                        <div className="card" style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                                <thead>
                                    <tr style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-color)' }}>
                                        <th style={{ padding: '14px 20px', fontWeight: '600' }}>Food Item</th>
                                        <th style={{ padding: '14px 20px', fontWeight: '600' }}>{isDonor ? 'Recipient' : 'Donor'}</th>
                                        <th style={{ padding: '14px 20px', fontWeight: '600' }}>Pickup Location</th>
                                        <th style={{ padding: '14px 20px', fontWeight: '600' }}>Status</th>
                                        <th style={{ padding: '14px 20px', fontWeight: '600' }}>Completion Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {completedPickups.map((p) => {
                                        const cp = isDonor ? p.recipientId : p.donorId;
                                        return (
                                            <tr key={p._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                                <td style={{ padding: '14px 20px', fontWeight: '600' }}>
                                                    {p.donationId?.foodName || 'Surplus Item'}
                                                </td>
                                                <td style={{ padding: '14px 20px' }}>
                                                    {cp?.organizationName || cp?.name}
                                                </td>
                                                <td style={{ padding: '14px 20px' }}>
                                                    {p.pickupAddress}
                                                </td>
                                                <td style={{ padding: '14px 20px' }}>
                                                    <span className="badge badge-completed">✓ Completed</span>
                                                </td>
                                                <td style={{ padding: '14px 20px', color: 'var(--text-muted)' }}>
                                                    {p.completedAt ? new Date(p.completedAt).toLocaleDateString() : 'Finished'}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PickupSchedule;
