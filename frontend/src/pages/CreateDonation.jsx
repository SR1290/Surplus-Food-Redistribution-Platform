import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import * as donationService from '../services/donationService';
import {
    UtensilsCrossed,
    Upload,
    Clock,
    MapPin,
    Package,
    ArrowLeft,
    CheckCircle2,
    Sparkles,
    AlertCircle
} from 'lucide-react';

const CreateDonation = () => {
    const { user } = useAuth();
    const { showToast } = useNotification();
    const navigate = useNavigate();

    // Default dates: prepared now, expiring in 6 hours
    const now = new Date();
    const future6Hours = new Date(now.getTime() + 6 * 60 * 60 * 1000);
    const toIsoStringLocal = (date) => new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

    const [formData, setFormData] = useState({
        foodName: '',
        foodCategory: 'Cooked Food',
        description: '',
        quantity: 30,
        quantityUnit: 'meals',
        preparedAt: toIsoStringLocal(now),
        expiryTime: toIsoStringLocal(future6Hours),
        pickupStartTime: toIsoStringLocal(now),
        pickupEndTime: toIsoStringLocal(new Date(now.getTime() + 4 * 60 * 60 * 1000)),
        pickupAddress: user?.address || '75 East Arokiasamy Road, R.S. Puram',
        city: user?.city || 'Coimbatore'
    });

    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                setError('Image size exceeds 5MB limit.');
                return;
            }
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.foodName || !formData.quantity || !formData.expiryTime || !formData.pickupAddress) {
            setError('Please fill in all mandatory fields.');
            return;
        }

        if (new Date(formData.expiryTime) <= new Date(formData.preparedAt)) {
            setError('Expiry time must be after preparation time.');
            return;
        }

        setLoading(true);
        try {
            const data = new FormData();
            Object.keys(formData).forEach((key) => {
                data.append(key, formData[key]);
            });

            if (imageFile) {
                data.append('image', imageFile);
            }

            const res = await donationService.createDonation(data);
            if (res.success) {
                // Reset form to initial state
                setFormData({
                    foodName: '',
                    foodCategory: 'Cooked Food',
                    description: '',
                    quantity: 30,
                    quantityUnit: 'meals',
                    preparedAt: toIsoStringLocal(now),
                    expiryTime: toIsoStringLocal(future6Hours),
                    pickupStartTime: toIsoStringLocal(now),
                    pickupEndTime: toIsoStringLocal(new Date(now.getTime() + 4 * 60 * 60 * 1000)),
                    pickupAddress: user?.address || '75 East Arokiasamy Road, R.S. Puram',
                    city: user?.city || 'Coimbatore'
                });
                setImageFile(null);
                setImagePreview('');
                showToast('Food donation listed successfully! 🎉', 'success');
                navigate('/donor/donations');
            }
        } catch (err) {
            setError(err.message || 'Failed to list donation. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '40px 0 80px', background: 'var(--bg-page)' }}>
            <div className="container" style={{ maxWidth: '820px' }}>
                {/* Back button */}
                <Link to="/donor/dashboard" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--text-muted)',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    marginBottom: '20px'
                }}>
                    <ArrowLeft size={16} /> Back to Dashboard
                </Link>

                <div className="card" style={{ padding: '36px', boxShadow: 'var(--shadow-lg)' }}>
                    {/* Header */}
                    <div style={{ marginBottom: '28px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            background: '#dcfce7',
                            color: '#15803d',
                            padding: '4px 12px',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.8rem',
                            fontWeight: '700',
                            marginBottom: '10px'
                        }}>
                            <Sparkles size={14} /> Quick Surplus Redistribution
                        </div>
                        <h1 style={{ fontSize: '1.85rem', fontWeight: '800' }}>Post a New Food Donation</h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: '4px' }}>
                            Fill in details regarding food freshness, quantity, and collection window so nearby NGOs can request quickly.
                        </p>
                    </div>

                    {error && (
                        <div style={{
                            backgroundColor: '#fee2e2',
                            border: '1px solid #fca5a5',
                            color: '#b91c1c',
                            padding: '12px 16px',
                            borderRadius: 'var(--radius-md)',
                            fontSize: '0.88rem',
                            marginBottom: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                        }}>
                            <AlertCircle size={18} /> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Food Name & Category */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.8fr', gap: '16px' }}>
                            <div className="form-group">
                                <label className="form-label">
                                    <UtensilsCrossed size={16} /> Food Item Name / Title *
                                </label>
                                <input
                                    type="text"
                                    name="foodName"
                                    className="form-input"
                                    placeholder="e.g. Sambar Rice & Veggies, Chapati & Kurma"
                                    value={formData.foodName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Food Category *</label>
                                <select
                                    name="foodCategory"
                                    className="form-select"
                                    value={formData.foodCategory}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Cooked Food">Cooked Food (Hot Meals)</option>
                                    <option value="Bakery">Bakery / Breads & Buns</option>
                                    <option value="Fruits">Fresh Fruits</option>
                                    <option value="Vegetables">Raw Vegetables</option>
                                    <option value="Packaged Food">Packaged & Dry Snacks</option>
                                    <option value="Dairy">Dairy & Milk Products</option>
                                    <option value="Beverages">Fresh Juices & Beverages</option>
                                    <option value="Other">Other Food Surplus</option>
                                </select>
                            </div>
                        </div>

                        {/* Quantity & Unit */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label className="form-label">
                                    <Package size={16} /> Quantity Amount *
                                </label>
                                <input
                                    type="number"
                                    name="quantity"
                                    className="form-input"
                                    min="1"
                                    placeholder="e.g. 50"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Quantity Unit *</label>
                                <select
                                    name="quantityUnit"
                                    className="form-select"
                                    value={formData.quantityUnit}
                                    onChange={handleChange}
                                >
                                    <option value="meals">meals (portions)</option>
                                    <option value="kg">kg (kilograms)</option>
                                    <option value="boxes">boxes / containers</option>
                                    <option value="packets">packets / pouches</option>
                                    <option value="liters">liters (liquids)</option>
                                    <option value="items">items / units</option>
                                </select>
                            </div>
                        </div>

                        {/* Timestamps: Prepared At & Expiry Time */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label className="form-label">
                                    <Clock size={16} /> Prepared / Packed At
                                </label>
                                <input
                                    type="datetime-local"
                                    name="preparedAt"
                                    className="form-input"
                                    value={formData.preparedAt}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    <Clock size={16} color="#ef4444" /> Must Be Consumed Before (Expiry) *
                                </label>
                                <input
                                    type="datetime-local"
                                    name="expiryTime"
                                    className="form-input"
                                    value={formData.expiryTime}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Pickup Window */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <div className="form-group">
                                <label className="form-label">Pickup Available From</label>
                                <input
                                    type="datetime-local"
                                    name="pickupStartTime"
                                    className="form-input"
                                    value={formData.pickupStartTime}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Pickup Closes By</label>
                                <input
                                    type="datetime-local"
                                    name="pickupEndTime"
                                    className="form-input"
                                    value={formData.pickupEndTime}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Location Details */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: '16px' }}>
                            <div className="form-group">
                                <label className="form-label">
                                    <MapPin size={16} /> Exact Pickup Address *
                                </label>
                                <input
                                    type="text"
                                    name="pickupAddress"
                                    className="form-input"
                                    placeholder="Kitchen door, landmark, street address"
                                    value={formData.pickupAddress}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">City / Hub *</label>
                                <select
                                    name="city"
                                    className="form-select"
                                    value={formData.city}
                                    onChange={handleChange}
                                >
                                    <option value="Coimbatore">Coimbatore</option>
                                    <option value="Chennai">Chennai</option>
                                    <option value="Tiruppur">Tiruppur</option>
                                    <option value="Salem">Salem</option>
                                    <option value="Erode">Erode</option>
                                    <option value="Madurai">Madurai</option>
                                    <option value="Trichy">Trichy</option>
                                </select>
                            </div>
                        </div>

                        {/* Food Image Upload */}
                        <div className="form-group">
                            <label className="form-label">
                                <Upload size={16} /> Food Photo / Image (JPG, PNG, WEBP)
                            </label>
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                className="form-input"
                                onChange={handleImageChange}
                                style={{ padding: '8px' }}
                            />
                            {imagePreview && (
                                <div style={{ marginTop: '10px' }}>
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        style={{
                                            width: '100%',
                                            maxHeight: '200px',
                                            objectFit: 'cover',
                                            borderRadius: 'var(--radius-md)',
                                            border: '1px solid var(--border-color)'
                                        }}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Description & Storage Notes */}
                        <div className="form-group">
                            <label className="form-label">Description & Storage Instructions</label>
                            <textarea
                                name="description"
                                className="form-textarea"
                                rows="3"
                                placeholder="e.g. Freshly cooked for banquet. Kept hot in thermal containers. Vegetarian preparation."
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Submit button */}
                        <div style={{ marginTop: '30px', display: 'flex', gap: '14px' }}>
                            <button
                                type="submit"
                                className="btn btn-primary btn-lg"
                                style={{ flex: 1 }}
                                disabled={loading}
                            >
                                {loading ? 'Publishing Listing...' : 'Publish Food Donation'}
                            </button>

                            <Link to="/donor/dashboard" className="btn btn-outline btn-lg">
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateDonation;
