import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import * as donationService from '../services/donationService';
import FoodCard from '../components/FoodCard';
import {
    Utensils,
    HeartHandshake,
    ShieldCheck,
    Truck,
    Sparkles,
    ArrowRight,
    TrendingUp,
    Users,
    Leaf,
    Clock,
    Building2,
    CheckCircle2
} from 'lucide-react';

const Home = () => {
    const { user, isAuthenticated } = useAuth();
    const [recentDonations, setRecentDonations] = useState([]);
    const [stats, setStats] = useState({
        mealsServed: 850,
        foodWasteSavedKg: 380,
        co2PreventedKg: 950,
        totalDonors: 18,
        totalRecipients: 24
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadHomeData = async () => {
            try {
                const donRes = await donationService.getDonations({ limit: 4 });
                if (donRes.success && Array.isArray(donRes.data)) {
                    setRecentDonations(donRes.data.slice(0, 4));
                }

                const statRes = await donationService.getPublicStats();
                if (statRes.success && statRes.data) {
                    setStats({
                        mealsServed: statRes.data.mealsServed || 850,
                        foodWasteSavedKg: statRes.data.foodWasteSavedKg || 380,
                        co2PreventedKg: statRes.data.co2PreventedKg || 950,
                        totalDonors: statRes.data.totalDonors || 18,
                        totalRecipients: statRes.data.totalRecipients || 24
                    });
                }
            } catch (error) {
                console.log('Using fallback home stats');
            } finally {
                setLoading(false);
            }
        };

        loadHomeData();
    }, []);

    const getPrimaryCTALink = () => {
        if (!isAuthenticated) return '/register';
        if (user?.role === 'donor') return '/donor/donations/create';
        return '/recipient/food';
    };

    return (
        <div>
            {/* HERO SECTION */}
            <section style={{
                background: 'linear-gradient(135deg, #f0fdf4 0%, #ffffff 50%, #fff7ed 100%)',
                padding: '80px 0 60px',
                borderBottom: '1px solid var(--border-color)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div
                    className="container hero-grid"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1.2fr 0.8fr',
                        gap: '40px',
                        alignItems: 'center'
                    }}
                >
                    <div>
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            background: '#dcfce7',
                            color: '#15803d',
                            padding: '6px 16px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.85rem',
                            fontWeight: '700',
                            marginBottom: '20px'
                        }}>
                            <Leaf size={16} /> Surplus Food Redistribution Platform
                        </div>

                        <h1 style={{
                            fontSize: '3.2rem',
                            fontWeight: '800',
                            letterSpacing: '-1.5px',
                            lineHeight: '1.15',
                            marginBottom: '20px',
                            color: '#0f172a'
                        }}>
                            Share Food. <span style={{ color: 'var(--primary)' }}>Reduce Waste.</span><br />
                            <span style={{ color: 'var(--secondary)' }}>Feed Communities.</span>
                        </h1>

                        <p style={{
                            fontSize: '1.15rem',
                            color: 'var(--text-muted)',
                            lineHeight: '1.7',
                            marginBottom: '32px',
                            maxWidth: '560px'
                        }}>
                            FOOD CONNECT seamlessly connects restaurants, hotels, supermarkets, and event caterers with verified NGOs, shelters, and orphanages across Tamil Nadu for rapid, safe food redistribution.
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                            <Link to={getPrimaryCTALink()} className="btn btn-primary btn-lg">
                                <Utensils size={18} />
                                {isAuthenticated && user?.role === 'donor' ? 'Donate Food Now' : 'Donate Food'}
                            </Link>

                            <Link to="/recipient/food" className="btn btn-secondary btn-lg">
                                <HeartHandshake size={18} /> Find & Claim Food
                            </Link>

                            <Link to="/about" className="btn btn-outline btn-lg">
                                How It Works
                            </Link>
                        </div>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '24px',
                            marginTop: '40px',
                            paddingTop: '24px',
                            borderTop: '1px solid var(--border-color)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <ShieldCheck size={20} color="#16a34a" />
                                <span style={{ fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-main)' }}>
                                    100% Verified Partners
                                </span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Sparkles size={20} color="#ea580c" />
                                <span style={{ fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-main)' }}>
                                    Smart AI Match Scoring
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Hero Graphic Card */}
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            background: '#ffffff',
                            borderRadius: '24px',
                            boxShadow: 'var(--shadow-xl)',
                            padding: '24px',
                            border: '1px solid var(--border-color)',
                            position: 'relative'
                        }}>
                            <img
                                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&auto=format&fit=crop&q=80"
                                alt="Food Redistribution Charity"
                                style={{
                                    width: '100%',
                                    height: '280px',
                                    objectFit: 'cover',
                                    borderRadius: '16px',
                                    marginBottom: '18px'
                                }}
                            />

                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                background: 'var(--bg-subtle)',
                                padding: '12px 18px',
                                borderRadius: 'var(--radius-md)'
                            }}>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                        ACTIVE REDISTRIBUTION
                                    </div>
                                    <div style={{ fontWeight: '800', fontSize: '1rem', color: 'var(--primary)' }}>
                                        Tamil Nadu Regional Grid
                                    </div>
                                </div>
                                <span className="badge badge-available">● Live & Ready</span>
                            </div>
                        </div>

                        {/* Floating Impact Card */}
                        <div style={{
                            position: 'absolute',
                            bottom: '-20px',
                            left: '-20px',
                            background: '#ffffff',
                            padding: '14px 20px',
                            borderRadius: '16px',
                            boxShadow: 'var(--shadow-lg)',
                            border: '1px solid var(--border-color)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px'
                        }}>
                            <div style={{
                                width: '42px',
                                height: '42px',
                                borderRadius: '12px',
                                background: '#dcfce7',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#16a34a'
                            }}>
                                <TrendingUp size={22} />
                            </div>
                            <div>
                                <div style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-main)', lineHeight: 1 }}>
                                    {stats.mealsServed}+
                                </div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                    Wholesome Meals Served
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* IMPACT COUNTERS */}
            <section style={{ padding: '40px 0', background: '#ffffff', borderBottom: '1px solid var(--border-color)' }}>
                <div className="container">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '24px',
                        textAlign: 'center'
                    }}>
                        <div style={{ padding: '16px' }}>
                            <div style={{ fontSize: '2.4rem', fontWeight: '800', color: 'var(--primary)', fontFamily: 'var(--font-heading)' }}>
                                {stats.foodWasteSavedKg} kg
                            </div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                Surplus Food Rescued
                            </div>
                        </div>

                        <div style={{ padding: '16px' }}>
                            <div style={{ fontSize: '2.4rem', fontWeight: '800', color: 'var(--secondary)', fontFamily: 'var(--font-heading)' }}>
                                {stats.mealsServed}
                            </div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                Meals Delivered to Needy
                            </div>
                        </div>

                        <div style={{ padding: '16px' }}>
                            <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#2563eb', fontFamily: 'var(--font-heading)' }}>
                                {stats.co2PreventedKg} kg
                            </div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                Greenhouse CO₂ Prevented
                            </div>
                        </div>

                        <div style={{ padding: '16px' }}>
                            <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#7c3aed', fontFamily: 'var(--font-heading)' }}>
                                100%
                            </div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                                Non-Profit Charity Free Model
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* RECENT SURPLUS FOOD PREVIEW */}
            <section style={{ padding: '70px 0', background: 'var(--bg-page)' }}>
                <div className="container">
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'flex-end',
                        justifyContent: 'space-between',
                        marginBottom: '36px',
                        gap: '16px'
                    }}>
                        <div>
                            <div style={{
                                color: 'var(--primary)',
                                fontWeight: '700',
                                fontSize: '0.85rem',
                                textTransform: 'uppercase',
                                letterSpacing: '1px'
                            }}>
                                Available Right Now
                            </div>
                            <h2 style={{ fontSize: '2rem', fontWeight: '800', marginTop: '4px' }}>
                                Fresh Surplus Food Listings
                            </h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                                Verified edible food available for immediate pickup by registered shelters and charities.
                            </p>
                        </div>
                        <Link to="/recipient/food" className="btn btn-outline">
                            View All Surplus Food <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
                        gap: '24px'
                    }}>
                        {recentDonations.length > 0 ? (
                            recentDonations.map((donation) => (
                                <FoodCard key={donation._id} donation={donation} />
                            ))
                        ) : (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', background: '#fff', borderRadius: '16px' }}>
                                <p style={{ color: 'var(--text-muted)' }}>Loading surplus food listings...</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section style={{ padding: '80px 0', background: '#ffffff', borderTop: '1px solid var(--border-color)' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 50px' }}>
                        <span style={{ color: 'var(--secondary)', fontWeight: '700', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                            Step-By-Step Workflow
                        </span>
                        <h2 style={{ fontSize: '2.2rem', fontWeight: '800', marginTop: '6px' }}>
                            How FOOD CONNECT Works
                        </h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '8px' }}>
                            From surplus kitchen to shelter dining table in 5 simple and transparent steps.
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                        gap: '24px'
                    }}>
                        {/* Step 1 */}
                        <div className="card" style={{ padding: '24px', position: 'relative' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: '#dcfce7',
                                color: 'var(--primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '800',
                                fontSize: '1.2rem',
                                marginBottom: '16px'
                            }}>
                                1
                            </div>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '8px' }}>Donor Posts Food</h3>
                            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                                Restaurant, hotel or caterer lists safe surplus food with quantity, expiry timer, and pickup window.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="card" style={{ padding: '24px' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: '#ffedd5',
                                color: 'var(--secondary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '800',
                                fontSize: '1.2rem',
                                marginBottom: '16px'
                            }}>
                                2
                            </div>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '8px' }}>Smart AI Matching</h3>
                            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                                Algorithmic scoring matches food with the nearest verified recipient based on distance, quantity, and urgency.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="card" style={{ padding: '24px' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: '#dbeafe',
                                color: '#2563eb',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '800',
                                fontSize: '1.2rem',
                                marginBottom: '16px'
                            }}>
                                3
                            </div>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '8px' }}>Recipient Claims</h3>
                            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                                NGO or shelter requests required quantity. Donor receives instant notification and approves with 1 click.
                            </p>
                        </div>

                        {/* Step 4 */}
                        <div className="card" style={{ padding: '24px' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: '#ede9fe',
                                color: '#7c3aed',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '800',
                                fontSize: '1.2rem',
                                marginBottom: '16px'
                            }}>
                                4
                            </div>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '8px' }}>Pickup & Transport</h3>
                            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                                Coordinated pickup schedule with address directions, time slot, and verification handoff code.
                            </p>
                        </div>

                        {/* Step 5 */}
                        <div className="card" style={{ padding: '24px' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: '#e0f2fe',
                                color: '#0284c7',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: '800',
                                fontSize: '1.2rem',
                                marginBottom: '16px'
                            }}>
                                5
                            </div>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '8px' }}>Completed & Fed</h3>
                            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                                Safe meals served, waste diverted from landfill, and positive community impact logged to dashboard.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CALL TO ACTION BANNER */}
            <section style={{
                padding: '70px 0',
                background: 'var(--primary-gradient)',
                color: '#ffffff'
            }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#ffffff', marginBottom: '16px' }}>
                        Ready to Make a Real Impact Today?
                    </h2>
                    <p style={{ fontSize: '1.1rem', color: '#dcfce7', lineHeight: '1.6', marginBottom: '32px' }}>
                        Whether you have excess cooked meals from a banquet or manage a shelter caring for children and elders, FOOD CONNECT is here to make redistribution effortless.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
                        <Link to="/register" className="btn btn-secondary btn-lg" style={{ background: '#ffffff', color: '#0f172a' }}>
                            Join Food Connect Free
                        </Link>
                        <Link to="/login" className="btn btn-outline btn-lg" style={{ borderColor: '#ffffff', color: '#ffffff' }}>
                            Partner Login
                        </Link>
                    </div>
                </div>
            </section>

            <style>{`
                @media (max-width: 900px) {
                    .hero-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
};

export default Home;
