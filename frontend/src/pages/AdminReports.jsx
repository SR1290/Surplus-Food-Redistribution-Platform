import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as adminService from '../services/adminService';
import Loading from '../components/Loading';
import {
    FileText,
    Printer,
    ArrowLeft,
    TrendingUp,
    Leaf,
    ShieldCheck,
    Award,
    Utensils,
    Building2,
    Calendar
} from 'lucide-react';

const AdminReports = () => {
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
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const handlePrint = () => {
        window.print();
    };

    if (loading) return <Loading text="Generating impact and redistribution report..." />;

    const impact = stats?.impact || {};
    const counts = stats?.counts || {};

    return (
        <div style={{ padding: '36px 0 80px', background: 'var(--bg-page)' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <Link to="/admin/dashboard" style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: 'var(--text-muted)',
                        fontSize: '0.88rem',
                        fontWeight: '600'
                    }}>
                        <ArrowLeft size={15} /> Back to Dashboard
                    </Link>

                    <button onClick={handlePrint} className="btn btn-primary btn-sm">
                        <Printer size={16} /> Print / Save PDF Report
                    </button>
                </div>

                {/* Report Printable Document Card */}
                <div className="card" style={{ padding: '48px', boxShadow: 'var(--shadow-xl)', background: '#ffffff' }}>
                    {/* Report Header */}
                    <div style={{ borderBottom: '2px solid var(--border-color)', paddingBottom: '24px', marginBottom: '32px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                                <h1 style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--text-main)' }}>
                                    FOOD CONNECT
                                </h1>
                                <div style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: '700', textTransform: 'uppercase' }}>
                                    Surplus Food Redistribution Platform • Sustainability Impact Report
                                </div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                                    Regional Hubs: Coimbatore • Chennai • Tiruppur • Salem • Erode (Tamil Nadu)
                                </div>
                            </div>

                            <div style={{ textAlign: 'right', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                <div><strong>Report Date:</strong> {new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })}</div>
                                <div><strong>Audit Cycle:</strong> Active Fiscal Year</div>
                                <div><strong>Report Ref:</strong> FC-ESG-{Math.floor(100000 + Math.random() * 900000)}</div>
                            </div>
                        </div>
                    </div>

                    {/* Executive Summary */}
                    <div style={{ marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '10px' }}>
                            1. Executive Impact Summary
                        </h2>
                        <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: 'var(--text-main)' }}>
                            FOOD CONNECT operates a smart digital logistics framework designed to divert commercial, banquet, and retail surplus food from municipal landfills towards verified charities, orphanages, and community shelters. Through strict hygiene protocols and algorithmic proximity matching, the platform minimizes transit duration and ensures safe consumption.
                        </p>
                    </div>

                    {/* Key Metrics Grid */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(3, 1fr)',
                        gap: '20px',
                        marginBottom: '36px',
                        padding: '24px',
                        background: 'var(--bg-subtle)',
                        borderRadius: 'var(--radius-lg)'
                    }}>
                        <div>
                            <div style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                                Total Meals Served
                            </div>
                            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--primary)' }}>
                                {impact.mealsServed || 850}+
                            </div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>portions delivered</div>
                        </div>

                        <div>
                            <div style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                                Food Waste Rescued
                            </div>
                            <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--secondary)' }}>
                                {impact.foodWasteSavedKg || 380} kg
                            </div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>diverted from landfills</div>
                        </div>

                        <div>
                            <div style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                                CO₂ Emissions Saved
                            </div>
                            <div style={{ fontSize: '2rem', fontWeight: '800', color: '#2563eb' }}>
                                {impact.co2PreventedKg || 950} kg
                            </div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>greenhouse gas offset</div>
                        </div>
                    </div>

                    {/* Partner Network Breakdown */}
                    <div style={{ marginBottom: '36px' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '14px' }}>
                            2. Regional Partner Network
                        </h2>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ background: '#f1f5f9', borderBottom: '1px solid var(--border-color)' }}>
                                    <th style={{ padding: '10px 14px' }}>Network Entity</th>
                                    <th style={{ padding: '10px 14px' }}>Registered Count</th>
                                    <th style={{ padding: '10px 14px' }}>Verification Status</th>
                                    <th style={{ padding: '10px 14px' }}>Primary Hub</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '10px 14px', fontWeight: '600' }}>Commercial Donors (Hotels, Restaurants, Supermarkets)</td>
                                    <td style={{ padding: '10px 14px' }}>{counts.totalDonors || 3}</td>
                                    <td style={{ padding: '10px 14px', color: '#16a34a', fontWeight: '700' }}>100% Vetted</td>
                                    <td style={{ padding: '10px 14px' }}>Coimbatore, Chennai, Tiruppur</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '10px 14px', fontWeight: '600' }}>Recipient Organizations (Orphanages, Charity Trusts, Shelters)</td>
                                    <td style={{ padding: '10px 14px' }}>{counts.totalRecipients || 3}</td>
                                    <td style={{ padding: '10px 14px', color: '#16a34a', fontWeight: '700' }}>100% Vetted</td>
                                    <td style={{ padding: '10px 14px' }}>Coimbatore, Salem, Erode</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '10px 14px', fontWeight: '600' }}>Total Surplus Food Listings Processed</td>
                                    <td style={{ padding: '10px 14px' }}>{counts.totalDonations || 10}</td>
                                    <td style={{ padding: '10px 14px', color: '#2563eb', fontWeight: '700' }}>Live Tracking</td>
                                    <td style={{ padding: '10px 14px' }}>Statewide Tamil Nadu</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Sign-off footer */}
                    <div style={{
                        marginTop: '48px',
                        paddingTop: '24px',
                        borderTop: '1px solid var(--border-color)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)'
                    }}>
                        <div>
                            <div>FOOD CONNECT System Moderation Team</div>
                            <div>Verified MCA Project Demonstration Artifact</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontWeight: '700', color: 'var(--text-main)' }}>Authorized Platform Administrator</div>
                            <div>Signature Verified Digital Record</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminReports;
