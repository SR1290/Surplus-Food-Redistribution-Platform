import React from 'react';
import { ShieldCheck, Heart, Leaf, Utensils, Award, Sparkles, CheckCircle2, Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div style={{ paddingBottom: '80px' }}>
            {/* Header Banner */}
            <section style={{
                background: 'linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)',
                padding: '60px 0 40px',
                borderBottom: '1px solid var(--border-color)',
                textAlign: 'center'
            }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: '#dcfce7',
                        color: '#15803d',
                        padding: '4px 14px',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.82rem',
                        fontWeight: '700',
                        marginBottom: '16px'
                    }}>
                        <Globe size={15} /> Mission & Impact
                    </div>
                    <h1 style={{ fontSize: '2.8rem', fontWeight: '800', marginBottom: '16px' }}>
                        Transforming Food Waste Into <span style={{ color: 'var(--primary)' }}>Community Nourishment</span>
                    </h1>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.7' }}>
                        FOOD CONNECT is an end-to-end digital logistics bridge connecting commercial & domestic food donors with verified charities, orphanages, and community shelters.
                    </p>
                </div>
            </section>

            <div className="container" style={{ marginTop: '50px' }}>
                {/* Two Column Problem vs Solution */}
                <div className="grid-2" style={{ marginBottom: '60px', alignItems: 'center' }}>
                    <div>
                        <span style={{ color: 'var(--secondary)', fontWeight: '700', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                            The Core Problem
                        </span>
                        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginTop: '6px', marginBottom: '16px' }}>
                            Tonnes of Edible Food Wasted While Millions Go Hungry
                        </h2>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', marginBottom: '16px' }}>
                            In India, millions of kilograms of perfectly safe, prepared food are discarded each day from weddings, hotels, catering events, and corporate cafeterias simply due to a lack of rapid communication with nearby shelters.
                        </p>
                        <p style={{ color: 'var(--text-muted)', lineHeight: '1.7' }}>
                            Simultaneously, children's homes, old age shelters, and disability care centers spend significant portions of their fragile budgets purchasing groceries.
                        </p>
                    </div>

                    <div className="card" style={{ padding: '30px', background: 'var(--primary-light)', borderColor: '#86efac' }}>
                        <h3 style={{ color: 'var(--primary-dark)', fontSize: '1.4rem', fontWeight: '800', marginBottom: '16px' }}>
                            Our Solution: FOOD CONNECT
                        </h3>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                <CheckCircle2 size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <span><strong>Instant Redistribution:</strong> Donors post surplus food in less than 60 seconds with photos & expiry times.</span>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                <CheckCircle2 size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <span><strong>Smart Compatibility Scoring:</strong> AI algorithm matches proximity, volume capacity, and urgent expiry timers.</span>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                <CheckCircle2 size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                                <span><strong>Verification & Safety:</strong> Every recipient organization is vetted with active identity & location verification.</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Hygiene & Safety Standards */}
                <div style={{ marginBottom: '60px' }}>
                    <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px' }}>
                        <span style={{ color: 'var(--primary)', fontWeight: '700', fontSize: '0.85rem', textTransform: 'uppercase' }}>
                            Quality Assurance
                        </span>
                        <h2 style={{ fontSize: '2rem', fontWeight: '800', marginTop: '6px' }}>
                            Food Safety & Hygiene Guidelines
                        </h2>
                    </div>

                    <div className="grid-3">
                        <div className="card" style={{ padding: '24px' }}>
                            <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#dcfce7', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                                <ShieldCheck size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '8px' }}>Clean Handling</h3>
                            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                                Food must be packed in clean, food-grade thermal containers or sealed pouches immediately after preparation to maintain hygiene.
                            </p>
                        </div>

                        <div className="card" style={{ padding: '24px' }}>
                            <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#ffedd5', color: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                                <Utensils size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '8px' }}>Transparent Expiry</h3>
                            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                                Every listing includes preparation timestamp, consumption window, and strict expiry limit beyond which items are delisted.
                            </p>
                        </div>

                        <div className="card" style={{ padding: '24px' }}>
                            <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#dbeafe', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                                <Leaf size={24} />
                            </div>
                            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', marginBottom: '8px' }}>Zero Food Waste</h3>
                            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                                Diverting food from municipal landfills substantially decreases harmful methane & CO₂ emissions in Tamil Nadu ecosystems.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="card" style={{
                    background: 'var(--primary-gradient)',
                    color: '#ffffff',
                    padding: '40px',
                    textAlign: 'center',
                    borderRadius: '20px'
                }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#fff', marginBottom: '12px' }}>
                        Be Part of the Food Rescue Movement
                    </h2>
                    <p style={{ fontSize: '1rem', color: '#dcfce7', maxWidth: '600px', margin: '0 auto 24px' }}>
                        Register your restaurant, hotel, or NGO today and start saving meals in your local community.
                    </p>
                    <Link to="/register" className="btn btn-secondary btn-lg" style={{ background: '#ffffff', color: '#0f172a' }}>
                        Get Started Now <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default About;
