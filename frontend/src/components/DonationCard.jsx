import React from 'react';
import { Package, Clock, MapPin, Edit, Trash2, CheckCircle, AlertCircle } from 'lucide-react';

const DonationCard = ({ donation, onEdit, onDelete, onStatusChange }) => {
    if (!donation) return null;

    const {
        _id,
        foodName,
        foodCategory,
        quantity,
        quantityUnit,
        expiryTime,
        city,
        status,
        image,
        createdAt
    } = donation;

    const fallbackImage = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80';

    const getStatusBadge = (st) => {
        switch (st) {
            case 'available':
                return <span className="badge badge-available">● Available</span>;
            case 'requested':
                return <span className="badge badge-requested">⏳ Request Received</span>;
            case 'approved':
                return <span className="badge badge-approved">✓ Request Approved</span>;
            case 'scheduled':
                return <span className="badge badge-scheduled">📅 Pickup Scheduled</span>;
            case 'completed':
                return <span className="badge badge-completed">🎉 Completed</span>;
            case 'expired':
                return <span className="badge badge-expired">✕ Expired</span>;
            default:
                return <span className="badge badge-category">{st}</span>;
        }
    };

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative', height: '160px', overflow: 'hidden' }}>
                <img
                    src={image || fallbackImage}
                    alt={foodName}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.target.src = fallbackImage; }}
                />
                <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
                    {getStatusBadge(status)}
                </div>
                <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(255,255,255,0.9)',
                    padding: '3px 8px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.72rem',
                    fontWeight: '700'
                }}>
                    {foodCategory}
                </div>
            </div>

            <div className="card-body" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{foodName}</h4>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <Package size={15} color="var(--secondary)" />
                    <span><strong>{quantity}</strong> {quantityUnit}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <Clock size={15} color="#ef4444" />
                    <span>Expires: {new Date(expiryTime).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <MapPin size={15} color="#2563eb" />
                    <span>{city}</span>
                </div>

                {/* Actions */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginTop: 'auto',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border-color)'
                }}>
                    {status === 'available' && (
                        <button
                            onClick={() => onEdit && onEdit(donation)}
                            className="btn btn-outline btn-sm"
                            style={{ flex: 1 }}
                        >
                            <Edit size={14} /> Edit
                        </button>
                    )}

                    {onDelete && (
                        <button
                            onClick={() => onDelete(_id)}
                            className="btn btn-ghost btn-sm"
                            style={{ color: '#ef4444' }}
                            title="Delete Listing"
                        >
                            <Trash2 size={16} />
                        </button>
                    )}

                    {status === 'scheduled' && (
                        <button
                            onClick={() => onStatusChange && onStatusChange(_id, 'completed')}
                            className="btn btn-primary btn-sm"
                            style={{ flex: 1 }}
                        >
                            <CheckCircle size={14} /> Mark Picked Up
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DonationCard;
