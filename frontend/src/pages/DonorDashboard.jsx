import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import * as donationService from '../services/donationService';
import * as requestService from '../services/requestService';
import * as pickupService from '../services/pickupService';
import Loading from '../components/Loading';
import {
    Package,
    CheckCircle2,
    Clock,
    AlertCircle,
    PlusCircle,
    ShoppingBag,
    Calendar,
    Users,
    ArrowRight,
    TrendingUp,
    Sparkles
} from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
);

const DonorDashboard = () => {
    const { user } = useAuth();
    const { showToast } = useNotification();

    const [donations, setDonations] = useState([]);
    const [requests, setRequests] = useState([]);
    const [pickups, setPickups] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadDashboardData = async () => {
        try {
            const [donRes, reqRes, pickRes] = await Promise.all([
                donationService.getMyDonations(),
                requestService.getReceivedRequests(),
                pickupService.getMyPickups()
            ]);

            if (donRes.success) setDonations(donRes.data);
            if (reqRes.success) setRequests(reqRes.data);
            if (pickRes.success) setPickups(pickRes.data);
        } catch (error) {
            console.error('Error loading donor dashboard:', error);
            showToast('Failed to load dashboard data', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboardData();
    }, []);

    const handleApprove = async (requestId) => {
        try {
            const res = await requestService.approveRequest(requestId);
            if (res.success) {
                showToast('Request approved! Pickup schedule created.', 'success');
                loadDashboardData();
            }
        } catch (err) {
            showToast(err.message || 'Approval failed', 'error');
        }
    };

    const handleReject = async (requestId) => {
        try {
            const res = await requestService.rejectRequest(requestId, 'Food already allocated');
            if (res.success) {
                showToast('Request rejected.', 'info');
                loadDashboardData();
            }
        } catch (err) {
            showToast(err.message || 'Action failed', 'error');
        }
    };

    if (loading) return <Loading text="Loading your donor dashboard..." />;

    // Counts
    const totalDonations = donations.length;
    const availableDonations = donations.filter((d) => d.status === 'available').length;
    const requestedDonations = donations.filter((d) => d.status === 'requested' || d.status === 'approved').length;
    const completedDonations = donations.filter((d) => d.status === 'completed').length;
    const expiredDonations = donations.filter((d) => d.status === 'expired').length;

    // Total meals quantity
    const totalMealsDonated = donations.reduce((sum, d) => sum + (Number(d.quantity) || 0), 0);

    // Chart Data Preparation: Categories
    const categoryCounts = donations.reduce((acc, d) => {
        acc[d.foodCategory] = (acc[d.foodCategory] || 0) + 1;
        return acc;
    }, {});

    const doughnutData = {
        labels: Object.keys(categoryCounts).length > 0 ? Object.keys(categoryCounts) : ['Cooked Food', 'Bakery', 'Fruits', 'Packaged Food'],
        datasets: [
            {
                data: Object.values(categoryCounts).length > 0 ? Object.values(categoryCounts) : [4, 2, 2, 1],
                backgroundColor: ['#16a34a', '#ea580c', '#2563eb', '#7c3aed', '#059669', '#d97706'],
                borderWidth: 2,
                borderColor: '#ffffff'
            }
        ]
    };

    // Monthly Bar Data Mockup / Aggregated
    const barData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        datasets: [
            {
                label: 'Redistributed Meals',
                data: [45, 80, 120, 160, 190, 210, 260, totalMealsDonated > 0 ? totalMealsDonated : 310],
                backgroundColor: '#16a34a',
                borderRadius: 8
            }
        ]
    };

    const pendingRequests = requests.filter((r) => r.status === 'pending');

    return (
        <div className="dashboard-layout">
            {/* Sidebar Navigation */}
            <aside className="dashboard-sidebar">
                <div style={{ padding: '0 8px 16px', borderBottom: '1px solid var(--border-color)', marginBottom: '8px' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                        Donor Workspace
                    </div>
                    <div style={{ fontWeight: '800', fontSize: '1.05rem', color: 'var(--text-main)' }}>
                        {user?.organizationName || user?.name}
                    </div>
                </div>

                <Link to="/donor/dashboard" className="sidebar-link active">
                    <TrendingUp size={18} /> Overview Dashboard
                </Link>
                <Link to="/donor/donations/create" className="sidebar-link" style={{ color: 'var(--primary)', fontWeight: '700' }}>
                    <PlusCircle size={18} /> + Post Food Donation
                </Link>
                <Link to="/donor/donations" className="sidebar-link">
                    <Package size={18} /> My Listed Donations
                </Link>
                <Link to="/donor/requests" className="sidebar-link">
                    <Users size={18} /> Incoming Claims {pendingRequests.length > 0 && `(${pendingRequests.length})`}
                </Link>
                <Link to="/donor/pickups" className="sidebar-link">
                    <Calendar size={18} /> Pickup Schedules
                </Link>
                <Link to="/profile" className="sidebar-link">
                    <CheckCircle2 size={18} /> Organization Profile
                </Link>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                {/* Welcome & Quick Action Header */}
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
                            Welcome, {user?.name?.split(' ')[0]} 🍲
                        </h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
                            Manage your surplus food listings, respond to shelter claims, and track community impact.
                        </p>
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <Link to="/donor/donations/create" className="btn btn-primary">
                            <PlusCircle size={18} /> Add Food Donation
                        </Link>
                    </div>
                </div>

                {/* Stat Metric Cards */}
                <div className="grid-4" style={{ marginBottom: '32px' }}>
                    {/* Total Donations */}
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#dcfce7', color: '#16a34a' }}>
                            <Package size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{totalDonations}</div>
                            <div className="stat-lbl">Total Donations</div>
                        </div>
                    </div>

                    {/* Available Items */}
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#dbeafe', color: '#2563eb' }}>
                            <Sparkles size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{availableDonations}</div>
                            <div className="stat-lbl">Available Now</div>
                        </div>
                    </div>

                    {/* In Request / Active */}
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#ffedd5', color: '#ea580c' }}>
                            <Clock size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{requestedDonations}</div>
                            <div className="stat-lbl">Claimed / Approved</div>
                        </div>
                    </div>

                    {/* Completed */}
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#e0f2fe', color: '#0284c7' }}>
                            <CheckCircle2 size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{completedDonations}</div>
                            <div className="stat-lbl">Completed Pickups</div>
                        </div>
                    </div>
                </div>

                {/* Urgent Request Alerts Banner */}
                {pendingRequests.length > 0 && (
                    <div className="card" style={{
                        padding: '20px 24px',
                        marginBottom: '32px',
                        borderLeft: '5px solid var(--secondary)',
                        background: '#fff7ed'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                            <div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#9a3412', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <Clock size={18} /> You Have {pendingRequests.length} Pending Recipient Request{pendingRequests.length > 1 ? 's' : ''}!
                                </h3>
                                <p style={{ fontSize: '0.88rem', color: '#c2410c', marginTop: '2px' }}>
                                    Charities and shelters are waiting for your approval to collect surplus meals.
                                </p>
                            </div>
                            <Link to="/donor/requests" className="btn btn-secondary btn-sm">
                                Review Requests <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>
                )}

                {/* Charts Grid */}
                <div className="grid-2" style={{ marginBottom: '36px' }}>
                    {/* Category Distribution Chart */}
                    <div className="card" style={{ padding: '24px' }}>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '16px' }}>
                            Food Category Distribution
                        </h3>
                        <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Doughnut
                                data={doughnutData}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { position: 'bottom' } }
                                }}
                            />
                        </div>
                    </div>

                    {/* Monthly Redistribution Bar Chart */}
                    <div className="card" style={{ padding: '24px' }}>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '16px' }}>
                            Monthly Meals Redistribution Trend
                        </h3>
                        <div style={{ height: '260px' }}>
                            <Bar
                                data={barData}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { display: false } },
                                    scales: { y: { beginAtZero: true } }
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Recent Donations Table */}
                <div className="card">
                    <div className="card-header">
                        <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>Recent Listed Donations</h3>
                        <Link to="/donor/donations" style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '700' }}>
                            View All ({donations.length})
                        </Link>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                            <thead>
                                <tr style={{ background: 'var(--bg-subtle)', color: 'var(--text-muted)', borderBottom: '1px solid var(--border-color)' }}>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Food Item</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Category</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Quantity</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Status</th>
                                    <th style={{ padding: '14px 20px', fontWeight: '600' }}>Expiry Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {donations.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
                                            No food donations created yet. Click "+ Add Food Donation" to get started.
                                        </td>
                                    </tr>
                                ) : (
                                    donations.slice(0, 5).map((d) => (
                                        <tr key={d._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td style={{ padding: '14px 20px', fontWeight: '600' }}>{d.foodName}</td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <span className="badge badge-category">{d.foodCategory}</span>
                                            </td>
                                            <td style={{ padding: '14px 20px' }}><strong>{d.quantity}</strong> {d.quantityUnit}</td>
                                            <td style={{ padding: '14px 20px' }}>
                                                <span className={`badge badge-${d.status}`}>{d.status}</span>
                                            </td>
                                            <td style={{ padding: '14px 20px', color: 'var(--text-muted)' }}>
                                                {new Date(d.expiryTime).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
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

export default DonorDashboard;
