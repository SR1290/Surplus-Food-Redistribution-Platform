import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import * as donationService from '../services/donationService';
import * as requestService from '../services/requestService';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import Loading from '../components/Loading';
import MatchScoreBadge from '../components/MatchScoreBadge';
import {
    UtensilsCrossed,
    Clock,
    MapPin,
    Package,
    Building2,
    ShieldCheck,
    Phone,
    ArrowLeft,
    Sparkles,
    CheckCircle2,
    AlertCircle,
    X,
    HeartHandshake
} from 'lucide-react';

const DonationDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();
    const { showToast } = useNotification();

    const [donation, setDonation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);

    // Claim Modal Form
    const [claimQuantity, setClaimQuantity] = useState('');
    const [claimMessage, setClaimMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [claimError, setClaimError] = useState('');

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const res = await donationService.getDonationById(id);
                if (res.success) {
                    setDonation(res.data);
                    setClaimQuantity(res.data.quantity);
                }
            } catch (error) {
                showToast('Failed to load donation details', 'error');
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id, showToast]);

    if (loading) return <Loading text="Loading surplus food details..." />;
    if (!donation) return (
        <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
            <h2>Food listing not found</h2>
            <Link to="/recipient/food" className="btn btn-primary" style={{ marginTop: '16px' }}>
                Back to Available Food
            </Link>
        </div>
    );

    const handleClaimSubmit = async (e) => {
        e.preventDefault();
        setClaimError('');

        if (!isAuthenticated) {
            navigate('/login', { state: { from: { pathname: `/recipient/food/${id}` } } });
            return;
        }

        if (user.role === 'donor') {
            setClaimError('Donor accounts cannot claim food. Please login with a recipient / NGO account.');
            return;
        }

        if (Number(claimQuantity) <= 0 || Number(claimQuantity) > donation.quantity) {
            setClaimError(`Please select a valid quantity between 1 and ${donation.quantity} ${donation.quantityUnit}.`);
            return;
        }

        setSubmitting(true);
        try {
            const payload = {
                donationId: donation._id,
                requestedQuantity: Number(claimQuantity),
                message: claimMessage || 'Requesting this surplus food for community shelter meals.'
            };

            const res = await requestService.createRequest(payload);
            if (res.success) {
                showToast('Food claim requested successfully! Awaiting donor approval 🎉', 'success');
                setIsClaimModalOpen(false);
                navigate('/recipient/requests');
            }
        } catch (err) {
            setClaimError(err.message || 'Failed to submit claim request.');
        } finally {
            setSubmitting(false);
        }
    };

    const fallbackImage = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80';

    return (
        <div style={{ padding: '36px 0 80px', background: 'var(--bg-page)' }}>
            <div className="container" style={{ maxWidth: '1000px' }}>
                {/* Back button */}
                <Link to="/recipient/food" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--text-muted)',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    marginBottom: '20px'
                }}>
                    <ArrowLeft size={16} /> Back to Catalog
                </Link>

                <div className="card" style={{ overflow: 'hidden', boxShadow: 'var(--shadow-xl)' }}>
                    {/* Hero Image Section */}
                    <div style={{ position: 'relative', height: '340px', width: '100%', background: '#0f172a' }}>
                        <img
                            src={donation.image || fallbackImage}
                            alt={donation.foodName}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={(e) => { e.target.src = fallbackImage; }}
                        />

                        {/* Badges on Image */}
                        <div style={{
                            position: 'absolute',
                            top: '20px',
                            left: '20px',
                            display: 'flex',
                            gap: '10px'
                        }}>
                            <span style={{
                                background: 'rgba(255, 255, 255, 0.95)',
                                padding: '6px 14px',
                                borderRadius: 'var(--radius-full)',
                                fontWeight: '700',
                                fontSize: '0.85rem',
                                color: 'var(--text-main)'
                            }}>
                                {donation.foodCategory}
                            </span>

                            <span className={`badge badge-${donation.status}`} style={{ fontSize: '0.85rem', padding: '6px 14px' }}>
                                {donation.status}
                            </span>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="card-body" style={{ padding: '36px' }}>
                        <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'flex-start',
                            justifyContent: 'space-between',
                            gap: '20px',
                            marginBottom: '24px'
                        }}>
                            <div>
                                <h1 style={{ fontSize: '2.2rem', fontWeight: '800', lineHeight: '1.2' }}>
                                    {donation.foodName}
                                </h1>
                                <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '6px' }}>
                                    Listed from <strong>{donation.city}</strong> by verified food provider.
                                </p>
                            </div>

                            {/* Smart Match Indicator */}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                                <MatchScoreBadge
                                    score={donation.matchScore}
                                    label={donation.matchLabel}
                                    color={donation.matchColor}
                                    breakdown={donation.matchBreakdown}
                                />
                                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                    Distance: ~{donation.distanceKm || 5} km
                                </span>
                            </div>
                        </div>

                        {/* Key Info Metric Grid */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '16px',
                            padding: '20px',
                            background: 'var(--bg-subtle)',
                            borderRadius: 'var(--radius-lg)',
                            marginBottom: '32px'
                        }}>
                            <div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '600' }}>TOTAL QUANTITY</div>
                                <div style={{ fontSize: '1.3rem', fontWeight: '800', color: 'var(--secondary)' }}>
                                    {donation.quantity} {donation.quantityUnit}
                                </div>
                            </div>

                            <div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '600' }}>PREPARED AT</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: '700' }}>
                                    {new Date(donation.preparedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' })}
                                </div>
                            </div>

                            <div>
                                <div style={{ fontSize: '0.78rem', color: '#b91c1c', fontWeight: '700' }}>CONSUME BEFORE (EXPIRY)</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#dc2626' }}>
                                    {new Date(donation.expiryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' })}
                                </div>
                            </div>

                            <div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '600' }}>PICKUP WINDOW</div>
                                <div style={{ fontSize: '1.05rem', fontWeight: '700', color: 'var(--primary)' }}>
                                    {donation.pickupStartTime ? new Date(donation.pickupStartTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Immediate'}
                                </div>
                            </div>
                        </div>

                        {/* Description & Handling */}
                        <div style={{ marginBottom: '32px' }}>
                            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '10px' }}>
                                Description & Hygiene Notes
                            </h3>
                            <p style={{ color: 'var(--text-main)', lineHeight: '1.7', fontSize: '0.95rem' }}>
                                {donation.description || 'Freshly prepared food surplus packed in hygienic food-grade containers. Kept in proper temperature control.'}
                            </p>
                        </div>

                        {/* Donor Credentials & Location Grid */}
                        <div className="grid-2" style={{ marginBottom: '36px' }}>
                            {/* Donor Card */}
                            <div className="card" style={{ padding: '20px', background: '#ffffff' }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>
                                    DONOR DETAILS
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                    <Building2 size={20} color="var(--primary)" />
                                    <h4 style={{ fontSize: '1.1rem', fontWeight: '800' }}>
                                        {donation.donorId?.organizationName || donation.donorId?.name}
                                    </h4>
                                    {donation.donorId?.isVerified && (
                                        <ShieldCheck size={18} color="#16a34a" title="Verified Organization" />
                                    )}
                                </div>
                                <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                                    Category: <strong>{donation.donorId?.donorType || 'Commercial Food Provider'}</strong>
                                </div>
                                {donation.donorId?.phone && (
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', marginTop: '6px' }}>
                                        <Phone size={15} color="var(--primary)" />
                                        <span>{donation.donorId.phone}</span>
                                    </div>
                                )}
                            </div>

                            {/* Location Card */}
                            <div className="card" style={{ padding: '20px', background: '#ffffff' }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', marginBottom: '8px' }}>
                                    PICKUP LOCATION & ADDRESS
                                </div>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                                    <MapPin size={20} color="#2563eb" style={{ flexShrink: 0, marginTop: '2px' }} />
                                    <div>
                                        <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>
                                            {donation.pickupAddress}
                                        </div>
                                        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '2px' }}>
                                            {donation.city}, Tamil Nadu
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Claim CTA Button */}
                        <div style={{
                            padding: '24px',
                            background: 'linear-gradient(135deg, #f0fdf4 0%, #fff7ed 100%)',
                            borderRadius: 'var(--radius-lg)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '16px'
                        }}>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '800' }}>
                                    Need this food for your shelter or community kitchen?
                                </h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                                    Claiming is 100% free for verified charities and orphanages.
                                </p>
                            </div>

                            {donation.status === 'available' || donation.status === 'requested' ? (
                                <button
                                    onClick={() => setIsClaimModalOpen(true)}
                                    className="btn btn-secondary btn-lg"
                                >
                                    <HeartHandshake size={20} /> Request / Claim Food
                                </button>
                            ) : (
                                <span className="badge badge-category" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
                                    This food is currently {donation.status}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Claim Modal Dialog */}
            {isClaimModalOpen && (
                <div className="modal-backdrop" onClick={() => setIsClaimModalOpen(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '32px' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: '20px',
                            borderBottom: '1px solid var(--border-color)',
                            paddingBottom: '12px'
                        }}>
                            <h3 style={{ fontSize: '1.35rem', fontWeight: '800' }}>
                                Claim Surplus Food
                            </h3>
                            <button
                                onClick={() => setIsClaimModalOpen(false)}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {claimError && (
                            <div style={{
                                backgroundColor: '#fee2e2',
                                color: '#b91c1c',
                                padding: '10px 14px',
                                borderRadius: 'var(--radius-md)',
                                fontSize: '0.85rem',
                                marginBottom: '18px'
                            }}>
                                {claimError}
                            </div>
                        )}

                        <form onSubmit={handleClaimSubmit}>
                            <div className="form-group">
                                <label className="form-label">Food Item</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={donation.foodName}
                                    disabled
                                    style={{ background: 'var(--bg-subtle)' }}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Requested Quantity (Max Available: {donation.quantity} {donation.quantityUnit}) *
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    max={donation.quantity}
                                    className="form-input"
                                    value={claimQuantity}
                                    onChange={(e) => setClaimQuantity(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Message / Note to Donor</label>
                                <textarea
                                    rows="3"
                                    className="form-textarea"
                                    placeholder="Explain your organization's beneficiary count and transport plan..."
                                    value={claimMessage}
                                    onChange={(e) => setClaimMessage(e.target.value)}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                                <button
                                    type="submit"
                                    className="btn btn-secondary btn-lg"
                                    style={{ flex: 1 }}
                                    disabled={submitting}
                                >
                                    {submitting ? 'Submitting Request...' : 'Confirm Food Claim'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsClaimModalOpen(false)}
                                    className="btn btn-outline"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DonationDetails;
