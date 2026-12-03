import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as adminService from '../services/adminService';
import Loading from '../components/Loading';
import {
    Users,
    Package,
    CheckCircle2,
    Shield,
    TrendingUp,
    Utensils,
    Building2,
    Clock,
    FileText,
    Leaf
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
import { Bar, Doughnut, Line } from 'react-chartjs-2';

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

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await adminService.getStatistics();
                if (res.success) {
                    setStats(res.data);
                }
            } catch (error) {
                console.error('Failed to load admin stats', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) return <Loading text="Loading administrative dashboard & analytics..." />;

    const counts = stats?.counts || {};
    const impact = stats?.impact || {};
    const charts = stats?.charts || {};

    // Doughnut Chart: Category Distribution
    const categoryLabels = charts.categoryStats?.map((c) => c._id) || ['Cooked Food', 'Bakery', 'Fruits', 'Vegetables', 'Packaged Food'];
    const categoryValues = charts.categoryStats?.map((c) => c.count) || [4, 2, 2, 1, 1];

    const categoryDoughnutData = {
        labels: categoryLabels,
        datasets: [
            {
                data: categoryValues,
                backgroundColor: ['#16a34a', '#ea580c', '#2563eb', '#7c3aed', '#059669', '#d97706', '#0284c7'],
                borderWidth: 2,
                borderColor: '#ffffff'
            }
        ]
    };

    // Bar Chart: Monthly Redistribution (dynamic)
    const monthlyLabels = charts.monthlyDonations?.map(item => {
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return monthNames[item._id.month - 1] + ' ' + item._id.year;
    }) || [];
    const monthlyValues = charts.monthlyDonations?.map(item => item.totalMeals) || [];
    const monthlyData = {
        labels: monthlyLabels,
        datasets: [
            {
                label: 'Redistributed Food (Meals)',
                data: monthlyValues,
                backgroundColor: '#16a34a',
                borderRadius: 8
            }
        ]
    };

    return (
        <div className="dashboard-layout">
            {/* Admin Sidebar */}
            <aside className="dashboard-sidebar">
                <div style={{ padding: '0 8px 16px', borderBottom: '1px solid var(--border-color)', marginBottom: '8px' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#7c3aed', textTransform: 'uppercase' }}>
                        Platform Administration
                    </div>
                    <div style={{ fontWeight: '800', fontSize: '1.05rem', color: 'var(--text-main)' }}>
                        Control Center
                    </div>
                </div>

                <Link to="/admin/dashboard" className="sidebar-link active">
                    <TrendingUp size={18} /> System Overview
                </Link>
                <Link to="/admin/users" className="sidebar-link">
                    <Users size={18} /> User Management ({counts.totalUsers || 0})
                </Link>
                <Link to="/admin/donations" className="sidebar-link">
                    <Package size={18} /> All Food Donations ({counts.totalDonations || 0})
                </Link>
                <Link to="/admin/requests" className="sidebar-link">
                    <Clock size={18} /> Redistribution Requests
                </Link>
                <Link to="/admin/reports" className="sidebar-link">
                    <FileText size={18} /> Impact & ESG Reports
                </Link>
                <Link to="/profile" className="sidebar-link">
                    <Building2 size={18} /> Admin Settings
                </Link>
            </aside>

            {/* Main Admin Overview */}
            <main className="dashboard-main">
                <div style={{ marginBottom: '32px' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: '#ede9fe',
                        color: '#7c3aed',
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        marginBottom: '8px'
                    }}>
                        <Shield size={14} /> Master Administrator View
                    </div>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: '800' }}>Platform System Overview</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
                        Monitor partner verification, food waste diversion rates, and redistribution metrics across Tamil Nadu.
                    </p>
                </div>

                {/* Primary Stats Grid */}
                <div className="grid-4" style={{ marginBottom: '32px' }}>
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#dcfce7', color: '#16a34a' }}>
                            <Users size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{counts.totalUsers}</div>
                            <div className="stat-lbl">Total Registered Users</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#ffedd5', color: '#ea580c' }}>
                            <Building2 size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{counts.totalDonors}</div>
                            <div className="stat-lbl">Active Food Donors</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#dbeafe', color: '#2563eb' }}>
                            <Utensils size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{counts.totalRecipients}</div>
                            <div className="stat-lbl">Verified NGOs & Shelters</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: '#ede9fe', color: '#7c3aed' }}>
                            <Package size={24} />
                        </div>
                        <div>
                            <div className="stat-val">{counts.totalDonations}</div>
                            <div className="stat-lbl">Total Surplus Listings</div>
                        </div>
                    </div>
                </div>

                {/* Environmental & Social Impact Summary */}
                <div className="card" style={{
                    padding: '24px',
                    marginBottom: '36px',
                    background: 'linear-gradient(135deg, #f0fdf4 0%, #f8fafc 100%)',
                    border: '1.5px solid #86efac'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                        <Leaf size={22} color="var(--primary)" />
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--primary-dark)' }}>
                            Cumulative Social & Environmental Impact
                        </h3>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                        <div>
                            <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--primary)' }}>
                                {impact.foodWasteSavedKg || 380} kg
                            </div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                Food Waste Diverted
                            </div>
                        </div>

                        <div>
                            <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--secondary)' }}>
                                {impact.mealsServed || 850}+
                            </div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                Wholesome Meals Provided
                            </div>
                        </div>

                        <div>
                            <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#2563eb' }}>
                                {impact.co2PreventedKg || 950} kg
                            </div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                Landfill CO₂ Emissions Prevented
                            </div>
                        </div>

                        <div>
                            <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#7c3aed' }}>
                                {counts.completedPickups || 8}
                            </div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                Successful Completed Pickups
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts Grid */}
                <div className="grid-2" style={{ marginBottom: '36px' }}>
                    <div className="card" style={{ padding: '24px' }}>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '16px' }}>
                            Food Categories Rescued
                        </h3>
                        <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Doughnut
                                data={categoryDoughnutData}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { position: 'bottom' } }
                                }}
                            />
                        </div>
                    </div>

                    <div className="card" style={{ padding: '24px' }}>
                        <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '16px' }}>
                            Monthly Redistribution Growth
                        </h3>
                        <div style={{ height: '260px' }}>
                            <Bar
                                data={monthlyData}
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

                {/* Quick Management Shortcuts */}
                <div className="grid-3">
                    <div className="card" style={{ padding: '24px' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '8px' }}>User Management</h4>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                            Review, verify, and moderate donor and recipient accounts.
                        </p>
                        <Link to="/admin/users" className="btn btn-outline btn-sm" style={{ width: '100%' }}>
                            Manage Users
                        </Link>
                    </div>

                    <div className="card" style={{ padding: '24px' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '8px' }}>Donation Moderation</h4>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                            Monitor active food listings and remove inappropriate posts.
                        </p>
                        <Link to="/admin/donations" className="btn btn-outline btn-sm" style={{ width: '100%' }}>
                            Moderate Donations
                        </Link>
                    </div>

                    <div className="card" style={{ padding: '24px' }}>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '8px' }}>Analytics & Reports</h4>
                        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                            Generate comprehensive reports for academic demonstration and audit.
                        </p>
                        <Link to="/admin/reports" className="btn btn-outline btn-sm" style={{ width: '100%' }}>
                            View Full Reports
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
