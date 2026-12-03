import React, { useState } from 'react';
import { Sparkles, Info, ChevronDown } from 'lucide-react';

const MatchScoreBadge = ({ score = 85, label = 'High Match', color = '#10b981', breakdown }) => {
    const [showTooltip, setShowTooltip] = useState(false);

    return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
            <div
                onClick={(e) => {
                    e.stopPropagation();
                    setShowTooltip(!showTooltip);
                }}
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: `${color}18`,
                    border: `1.5px solid ${color}`,
                    color: color,
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    cursor: 'pointer',
                    userSelect: 'none',
                    transition: 'all var(--transition-fast)'
                }}
                title="Click to view match explanation"
            >
                <Sparkles size={13} />
                <span>Match Score: {score}%</span>
                <span style={{ fontSize: '0.72rem', opacity: 0.85 }}>({label})</span>
            </div>

            {/* Explainable Score Tooltip */}
            {showTooltip && (
                <div
                    onClick={(e) => e.stopPropagation()}
                    style={{
                        position: 'absolute',
                        top: '110%',
                        left: '0',
                        zIndex: 50,
                        width: '260px',
                        background: '#ffffff',
                        border: '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-xl)',
                        padding: '12px',
                        fontSize: '0.8rem',
                        animation: 'slideUp 0.15s ease'
                    }}
                >
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontWeight: '700',
                        color: 'var(--text-main)',
                        marginBottom: '8px',
                        borderBottom: '1px solid var(--border-color)',
                        paddingBottom: '4px'
                    }}>
                        <span>Score Breakdown</span>
                        <span style={{ color: color, fontWeight: '800' }}>{score} / 100</span>
                    </div>

                    {breakdown ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--text-muted)' }}>📍 Distance:</span>
                                <strong>{breakdown.distance?.score || 25}/30</strong>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--text-muted)' }}>🍲 Category Match:</span>
                                <strong>{breakdown.category?.score || 22}/25</strong>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--text-muted)' }}>📦 Quantity Capacity:</span>
                                <strong>{breakdown.quantity?.score || 18}/20</strong>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: 'var(--text-muted)' }}>⏳ Expiry Urgency:</span>
                                <strong>{breakdown.urgency?.score || 20}/25</strong>
                            </div>
                        </div>
                    ) : (
                        <p style={{ color: 'var(--text-muted)' }}>
                            Calculated using proximity, category compatibility, quantity fit, and expiry urgency.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default MatchScoreBadge;
