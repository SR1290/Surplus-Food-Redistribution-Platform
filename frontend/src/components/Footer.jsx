import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Heart, ShieldCheck, MapPin, Mail, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: '#0f172a',
            color: '#94a3b8',
            marginTop: 'auto',
            borderTop: '1px solid #1e293b'
        }}>
            <div className="container" style={{ padding: '60px 20px 30px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '40px',
                    marginBottom: '40px'
                }}>
                    {/* Mission Branding */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                            <div style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '10px',
                                background: 'var(--primary-gradient)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#fff'
                            }}>
                                <UtensilsCrossed size={20} />
                            </div>
                            <span style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: '1.25rem',
                                fontWeight: '800',
                                color: '#ffffff'
                            }}>
                                FOOD <span style={{ color: '#22c55e' }}>CONNECT</span>
                            </span>
                        </div>
                        <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: '#cbd5e1' }}>
                            A dedicated food rescue & redistribution ecosystem bridging generous donors, hotels, and restaurants with verified NGOs, orphanages, and community shelters across Tamil Nadu.
                        </p>
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            marginTop: '16px',
                            background: '#1e293b',
                            padding: '6px 12px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.8rem',
                            color: '#22c55e'
                        }}>
                            <ShieldCheck size={16} /> Verified Safety & Hygiene
                        </div>
                    </div>

                    {/* Quick Navigation */}
                    <div>
                        <h4 style={{ color: '#ffffff', fontSize: '1rem', marginBottom: '16px' }}>Quick Navigation</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
                            <li><Link to="/" style={{ color: '#cbd5e1' }}>Home Platform</Link></li>
                            <li><Link to="/recipient/food" style={{ color: '#cbd5e1' }}>Browse Surplus Food</Link></li>
                            <li><Link to="/about" style={{ color: '#cbd5e1' }}>About Food Connect</Link></li>
                            <li><Link to="/donor/donations/create" style={{ color: '#cbd5e1' }}>Post Food Donation</Link></li>
                            <li><Link to="/login" style={{ color: '#cbd5e1' }}>Partner Login</Link></li>
                        </ul>
                    </div>

                    {/* Target Hubs */}
                    <div>
                        <h4 style={{ color: '#ffffff', fontSize: '1rem', marginBottom: '16px' }}>Active Regional Hubs</h4>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem' }}>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <MapPin size={15} color="#ea580c" /> Coimbatore (Headquarters & Central Hub)
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <MapPin size={15} color="#ea580c" /> Chennai (Metropolitan Redistribution)
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <MapPin size={15} color="#ea580c" /> Tiruppur (Textile & Community Kitchens)
                            </li>
                            <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <MapPin size={15} color="#ea580c" /> Salem & Erode (Shelters & Care Centers)
                            </li>
                        </ul>
                    </div>

                    {/* Contact & Support */}
                    <div>
                        <h4 style={{ color: '#ffffff', fontSize: '1rem', marginBottom: '16px' }}>Support & Coordination</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Mail size={16} color="#22c55e" /> contact@foodconnect.org
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Phone size={16} color="#22c55e" /> +91 98765 43210 (Toll-Free Helpline)
                            </div>
                            <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '6px' }}>
                                MCA Academic Project Demonstration • Built with React, Node.js, Express & MongoDB.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{
                    borderTop: '1px solid #1e293b',
                    paddingTop: '24px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    fontSize: '0.85rem'
                }}>
                    <div>
                        © {new Date().getFullYear()} FOOD CONNECT. All rights reserved. Fighting food waste with passion.
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#cbd5e1' }}>
                        Designed with <Heart size={14} color="#ef4444" fill="#ef4444" /> for Sustainable Communities
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
