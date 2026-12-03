import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import * as donationService from '../services/donationService';
import * as requestService from '../services/requestService';
import * as pickupService from '../services/pickupService';
import FoodCard from '../components/FoodCard';
import Loading from '../components/Loading';
import {
    Utensils,
    Clock,
    CheckCircle2,
    Truck,
    Sparkles,
    Search,
    ArrowRight,
    MapPin,
    Building2,
    Calendar
} from 'lucide-react';

const RecipientDashboard = () => {
    const { user } = useAuth();
    const { showToast } = useNotification();

    const [matchedDonations, setMatchedDonations] = useState([]);
    const [myRequests, setMyRequests] = useState([]);
    const [pickups, setPickups] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadDashboardData = async () => {
        try {
            const [donRes, reqRes, pickRes] = await Promise.all([
                donationService.getDonations({ sortBy: 'matchScore', limit: 4 }),
                requestService.getMyRequests(),
                pickupService.getMyPickups()
            ]);

            if (donRes.success) setMatchedDonations(donRes.data);
            if (reqRes.success) setMyRequests(reqRes.data);
            if (pickRes.success) setPickups(pickRes.data);
        } catch (error) {
            console.error('Recipient dashboard load error:', error);
            showToast('Failed to load recipient dashboard', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboardData();
    }, []);

    if (loading) return <Loading text="Loading recipient dashboard & smart matches..." />;

    const activeRequests = myRequests.filter((r) => r.status === 'pending');
    const approvedRequests = myRequests.filter((r) => r.status === 'approved');
    const scheduledPickups = pickups.filter((p) => p.status === 'scheduled');
    const completedPickups = pickups.filter((p) => p.status === 'completed');

    return (
        <div className="dashboard-layout">
            {/* Sidebar */}
            <aside className="dashboard-sidebar">
                <div style={{ padding: '0 8px 16px', borderBottom: '1px solid var(--border-color)', marginBottom: '8px' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Recipient Portal
                    </div>
                    <div style={{ fontWeight: '800', fontSize: '1.05rem', color: 'var(--text-main)' }}>
                        {user?.organizationName || user?.name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {user?.city || 'Tamil Nadu'} • {user?.organizationType || 'NGO'}
                    </div>
                </div>

                <Link to="/recipient/dashboard" className="sidebar-link active">
                    <Sparkles size={18} /> Smart Matching Hub
                </Link>
                <Link to="/recipient/food" className="sidebar-link" style={{ color: 'var(--primary)', fontWeight: '700' }}>
                    <Search size={18} /> Browse All Food ({matchedDonations.length}+)
                </Link>
                <Link to="/recipient/requests" className="sidebar-link">
                    <Clock size={18} /> My Claims & Requests ({myRequests.length})
                </Link>
                <Link to="/recipient/pickups" className="sidebar-link">
                    <Calendar size={18} /> Scheduled Pickups ({scheduledPickups.length})
                </Link>
                <Link to="/profile" className="sidebar-link">
                    <Building2 size={18} /> Organization Profile
                </Link>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                {/* Header */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    marginBottom: '32px'
                }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>
                            Hello, {user?.name?.split(' ')[0]} 🤝
                        </h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
                            Discover smart-matched surplus food near <strong>{user?.city || 'your area'}</strong> and coordinate instant pickups.
                        </p>
                    </div>

                    <Link to="/recipient/food" className="btn btn-primary">
                        <Search size={18} /> Browse Surplus Catalog
                    </Link>
                </div>

                {/* Metric Cards */}
                <div className="grid-4" style={{ marginBottom: '32px' }}>
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#dcfce7', color: '#16a34a' }}>
                            <Utensils size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{matchedDonations.length}</div>
                            <div className="stat-lbl">Active Food Nearby</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#ffedd5', color: '#ea580c' }}>
                            <Clock size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{activeRequests.length}</div>
                            <div className="stat-lbl">Pending Claims</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#ede9fe', color: '#7c3aed' }}>
                            <Truck size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{scheduledPickups.length}</div>
                            <div className="stat-lbl">Pickups Scheduled</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#e0f2fe', color: '#0284c7' }}>
                            <CheckCircle2 size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{completedPickups.length}</div>
                            <div className="stat-lbl">Completed Pickups</div>
                        </div>
                    </div>
                </div>

                {/* Approved Request Alert Banner */}
                {approvedRequests.length > 0 && (
                    <div className="card" style={{
                        padding: '20px 24px',
                        marginBottom: '32px',
                        borderLeft: '5px solid var(--primary)',
                        background: '#f0fdf4'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#166534', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <CheckCircle2 size={18} /> {approvedRequests.length} Claim{approvedRequests.length > 1 ? 's' : ''} Approved by Donor!
                                </h3>
                                <p style={{ fontSize: '0.88rem', color: '#15803d', marginTop: '2px' }}>
                                    Your requested food has been approved. Please view the pickup schedule and coordinate collection.
                                </p>
                            </div>
                            <Link to="/recipient/pickups" className="btn btn-primary btn-sm">
                                View Pickup Schedule <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>
                )}

                {/* Top Smart-Matched Surplus Food */}
                <div style={{ marginBottom: '40px' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '20px'
                    }}>
                        <div>
                            <div style={{
                                color: 'var(--primary)',
                                fontWeight: '700',
                                fontSize: '0.82rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                            }}>
                                Algorithmic Recommendation Engine
                            </div>
                            <h2 style={{ fontSize: '1.4rem', fontWeight: '800' }}>
                                Top Matched Food Near You (Coimbatore / Regional Hub)
                            </h2>
                        </div>

                        <Link to="/recipient/food" style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--primary)' }}>
                            View Full List →
                        </Link>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '24px'
                    }}>
                        {matchedDonations.length === 0 ? (
                            <div className="card" style={{ gridColumn: '1 / -1', padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                No surplus food listings available at this moment. Check back soon!
                            </div>
                        ) : (
                            matchedDonations.slice(0, 4).map((d) => (
                                <FoodCard key={d._id} donation={d} />
                            ))
                        )}
                    </div>
                </div>

                {/* Active Requests Tracker Table */}
                <div className="card">
                    <div className="card-header">
                        <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>Your Recent Food Claims</h3>
                        <Link to="/recipient/requests" style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '700' }}>
                            View All Claims ({myRequests.length})
                        </Link>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                            <thead>
                                <tr style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--border-color)' }}>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Food Item</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Donor Organization</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Quantity Claimed</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Status</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {myRequests.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                            You have not submitted any food requests yet. Browse the catalog to claim surplus meals.
                                        </td>
                                    </tr>
                                ) : (
                                    myRequests.slice(0, 4).map((req) => (
                                        <tr key={req._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '14px 20px', fontWeight: '600' }}>
                                                {req.donationId?.foodName || 'Surplus Item'}
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                {req.donorId?.organizationName || req.donorId?.name} ({req.donorId?.city})
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <strong>{req.requestedQuantity}</strong> {req.quantityUnit}
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <span className={`badge badge-${req.status}`}>{req.status}</span>
                                            </td>
                                            <td style={{ padding: '14px 20px' }}>
                                                {req.status === 'approved' ? (
                                                    <Link to="/recipient/pickups" className="btn btn-primary btn-sm">
                                                        Pickup Details
                                                    </Link>
                                                ) : (
                                                    <Link to={`/recipient/food/${req.donationId?._id}`} style={{ color: 'var(--primary)', fontWeight: '600' }}>
                                                        View Listing
                                                    </Link>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default RecipientDashboard;
