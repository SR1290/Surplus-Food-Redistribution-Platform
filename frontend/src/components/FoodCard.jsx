import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Package, ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import MatchScoreBadge from './MatchScoreBadge';

const FoodCard = ({ donation }) => {
    if (!donation) return null;

    const {
        _id,
        foodName,
        foodCategory,
        quantity,
        quantityUnit,
        expiryTime,
        city,
        pickupAddress,
        image,
        donorId,
        status,
        matchScore,
        matchLabel,
        matchColor,
        matchBreakdown,
        distanceKm
    } = donation;

    // Expiry calculation
    const getExpiryInfo = () => {
        if (!expiryTime) return { text: 'Available', isUrgent: false };
        const now = new Date();
        const expiry = new Date(expiryTime);
        const diffMs = expiry - now;
        const diffHours = Math.round(diffMs / (1000 * 60 * 60));

        if (diffMs <= 0) return { text: 'Expired', isUrgent: true, expired: true };
        if (diffHours < 4) return { text: `Expiring in ${Math.max(1, diffHours)} hrs (Urgent)`, isUrgent: true };
        if (diffHours < 24) return { text: `Expiring in ${diffHours} hrs`, isUrgent: false };
        const diffDays = Math.round(diffHours / 24);
        return { text: `Expires in ${diffDays} day${diffDays > 1 ? 's' : ''}`, isUrgent: false };
    };

    const expiryInfo = getExpiryInfo();

    const fallbackImage = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80';

    return (
        <div className="card card-hover" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Image & Badges */}
            <div style={{ position: 'relative', height: '190px', width: '100%', overflow: 'hidden', background: '#e2e8f0' }}>
                <img
                    src={image || fallbackImage}
                    alt={foodName}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease'
                    }}
                    onError={(e) => { e.target.src = fallbackImage; }}
                />
                
                {/* Category Badge */}
                <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(4px)',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    color: 'var(--text-main)',
                    boxShadow: 'var(--shadow-sm)'
                }}>
                    {foodCategory}
                </div>

                {/* Status or Expiry Urgency Tag */}
                <div style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: expiryInfo.isUrgent ? '#ef4444' : '#16a34a',
                    color: '#ffffff',
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.72rem',
                    fontWeight: '700',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
                }}>
                    {status === 'requested' ? 'Requested' : expiryInfo.text}
                </div>
            </div>

            {/* Content Body */}
            <div className="card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Match Score */}
                {matchScore !== undefined && (
                    <MatchScoreBadge
                        score={matchScore}
                        label={matchLabel}
                        color={matchColor}
                        breakdown={matchBreakdown}
                    />
                )}

                {/* Food Title */}
                <h3 style={{
                    fontSize: '1.15rem',
                    fontWeight: '700',
                    lineHeight: '1.3',
                    color: 'var(--text-main)',
                    marginTop: '2px'
                }}>
                    {foodName}
                </h3>

                {/* Donor Organization & City */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <Building2 size={15} color="var(--primary)" />
                    <span style={{ fontWeight: '600' }}>
                        {donorId?.organizationName || donorId?.name || 'Verified Donor'}
                    </span>
                    {donorId?.isVerified && (
                        <CheckCircle2 size={14} color="#16a34a" title="Verified Donor" />
                    )}
                </div>

                {/* Meta details */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '8px',
                    marginTop: 'auto',
                    padding: '10px',
                    background: 'var(--bg-subtle)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.82rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Package size={15} color="var(--secondary)" />
                        <span><strong>{quantity}</strong> {quantityUnit}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <MapPin size={15} color="#2563eb" />
                        <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                            {city || 'Nearby'} {distanceKm ? `(${distanceKm}km)` : ''}
                        </span>
                    </div>
                </div>

                {/* Action CTA */}
                <Link
                    to={`/recipient/food/${_id}`}
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%', marginTop: '6px' }}
                >
                    View Details & Request <ArrowRight size={15} />
                </Link>
            </div>
        </div>
    );
};

export default FoodCard;
