import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as donationService from '../services/donationService';
import { useNotification } from '../context/NotificationContext';
import DonationCard from '../components/DonationCard';
import Loading from '../components/Loading';
import { PlusCircle, ArrowLeft, Filter, Package, AlertCircle, X } from 'lucide-react';

const MyDonations = () => {
    const [donations, setDonations] = useState([]);
    const [filteredDonations, setFilteredDonations] = useState([]);
    const [selectedTab, setSelectedTab] = useState('all');
    const [loading, setLoading] = useState(true);
    const [editingDonation, setEditingDonation] = useState(null);
    const [editFormData, setEditFormData] = useState({});
    const [editLoading, setEditLoading] = useState(false);

    const { showToast } = useNotification();

    const fetchMyDonations = async () => {
        try {
            const res = await donationService.getMyDonations();
            if (res.success) {
                setDonations(res.data);
                filterList(res.data, selectedTab);
            }
        } catch (error) {
            showToast('Failed to fetch your donations', 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyDonations();
    }, []);

    const filterList = (list, tab) => {
        if (tab === 'all') {
            setFilteredDonations(list);
        } else {
            setFilteredDonations(list.filter((d) => d.status === tab));
        }
    };

    const handleTabChange = (tab) => {
        setSelectedTab(tab);
        filterList(donations, tab);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this food donation listing?')) {
            try {
                const res = await donationService.deleteDonation(id);
                if (res.success) {
                    showToast('Donation listing deleted successfully', 'success');
                    fetchMyDonations();
                }
            } catch (err) {
                showToast(err.message || 'Failed to delete listing', 'error');
            }
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            const res = await donationService.updateDonationStatus(id, newStatus);
            if (res.success) {
                showToast(`Donation status updated to ${newStatus}`, 'success');
                fetchMyDonations();
            }
        } catch (err) {
            showToast(err.message || 'Status update failed', 'error');
        }
    };

    const openEditModal = (donation) => {
        setEditingDonation(donation);
        setEditFormData({
            foodName: donation.foodName,
            foodCategory: donation.foodCategory,
            quantity: donation.quantity,
            quantityUnit: donation.quantityUnit,
            pickupAddress: donation.pickupAddress,
            city: donation.city,
            description: donation.description || ''
        });
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        setEditLoading(true);
        try {
            const res = await donationService.updateDonation(editingDonation._id, editFormData);
            if (res.success) {
                showToast('Donation updated successfully! ✨', 'success');
                setEditingDonation(null);
                fetchMyDonations();
            }
        } catch (err) {
            showToast(err.message || 'Failed to update donation', 'error');
        } finally {
            setEditLoading(false);
        }
    };

    if (loading) return <Loading text="Loading your food donations..." />;

    return (
        <div style={{ padding: '36px 0 80px', background: 'var(--bg-page)' }}>
            <div className="container">
                {/* Header with Navigation */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    marginBottom: '28px'
                }}>
                    <div>
                        <Link to="/donor/dashboard" style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            color: 'var(--text-muted)',
                            fontSize: '0.88rem',
                            fontWeight: '600',
                            marginBottom: '8px'
                        }}>
                            <ArrowLeft size={15} /> Back to Dashboard
                        </Link>
                        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>My Listed Food Donations</h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                            View, modify, and track the status of all surplus food you have posted.
                        </p>
                    </div>

                    <Link to="/donor/donations/create" className="btn btn-primary">
                        <PlusCircle size={18} /> Post New Food
                    </Link>
                </div>

                {/* Tab Filters */}
                <div style={{
                    display: 'flex',
                    gap: '8px',
                    overflowX: 'auto',
                    paddingBottom: '8px',
                    marginBottom: '28px',
                    borderBottom: '1px solid var(--border-color)'
                }}>
                    {[
                        { key: 'all', label: `All (${donations.length})` },
                        { key: 'available', label: `Available (${donations.filter((d) => d.status === 'available').length})` },
                        { key: 'requested', label: `Requests (${donations.filter((d) => d.status === 'requested').length})` },
                        { key: 'approved', label: `Approved (${donations.filter((d) => d.status === 'approved').length})` },
                        { key: 'scheduled', label: `Scheduled (${donations.filter((d) => d.status === 'scheduled').length})` },
                        { key: 'completed', label: `Completed (${donations.filter((d) => d.status === 'completed').length})` }
                    ].map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => handleTabChange(tab.key)}
                            style={{
                                padding: '8px 16px',
                                borderRadius: 'var(--radius-full)',
                                border: 'none',
                                background: selectedTab === tab.key ? 'var(--primary)' : 'transparent',
                                color: selectedTab === tab.key ? '#ffffff' : 'var(--text-muted)',
                                fontWeight: '700',
                                fontSize: '0.88rem',
                                cursor: 'pointer',
                                whiteSpace: 'nowrap',
                                transition: 'all var(--transition-fast)'
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Donations Grid */}
                {filteredDonations.length === 0 ? (
                    <div className="card" style={{ padding: '60px 20px', textAlign: 'center' }}>
                        <div style={{
                            width: '56px',
                            height: '56px',
                            borderRadius: '50%',
                            background: 'var(--bg-subtle)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-muted)',
                            marginBottom: '16px'
                        }}>
                            <Package size={28} />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>No donations found in this category</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px', maxWidth: '400px', margin: '6px auto 20px' }}>
                            {selectedTab === 'all'
                                ? "You haven't posted any surplus food yet. Share surplus food to help people in need!"
                                : `There are no donations currently marked as '${selectedTab}'.`}
                        </p>
                        <Link to="/donor/donations/create" className="btn btn-primary btn-sm">
                            <PlusCircle size={16} /> Post Food Donation Now
                        </Link>
                    </div>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '24px'
                    }}>
                        {filteredDonations.map((donation) => (
                            <DonationCard
                                key={donation._id}
                                donation={donation}
                                onEdit={openEditModal}
                                onDelete={handleDelete}
                                onStatusChange={handleStatusChange}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Edit Donation Modal */}
            {editingDonation && (
                <div className="modal-backdrop" onClick={() => setEditingDonation(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '28px' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: '20px',
                            borderBottom: '1px solid var(--border-color)',
                            paddingBottom: '12px'
                        }}>
                            <h3 style={{ fontSize: '1.3rem', fontWeight: '800' }}>Edit Food Donation</h3>
                            <button
                                onClick={() => setEditingDonation(null)}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleEditSubmit}>
                            <div className="form-group">
                                <label className="form-label">Food Title</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={editFormData.foodName || ''}
                                    onChange={(e) => setEditFormData({ ...editFormData, foodName: e.target.value })}
                                    required
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                                <div className="form-group">
                                    <label className="form-label">Category</label>
                                    <select
                                        className="form-select"
                                        value={editFormData.foodCategory || 'Cooked Food'}
                                        onChange={(e) => setEditFormData({ ...editFormData, foodCategory: e.target.value })}
                                    >
                                        <option value="Cooked Food">Cooked Food</option>
                                        <option value="Bakery">Bakery</option>
                                        <option value="Fruits">Fruits</option>
                                        <option value="Vegetables">Vegetables</option>
                                        <option value="Packaged Food">Packaged Food</option>
                                        <option value="Dairy">Dairy</option>
                                        <option value="Beverages">Beverages</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Quantity</label>
                                    <input
                                        type="number"
                                        min="1"
                                        className="form-input"
                                        value={editFormData.quantity || 1}
                                        onChange={(e) => setEditFormData({ ...editFormData, quantity: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Pickup Address</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={editFormData.pickupAddress || ''}
                                    onChange={(e) => setEditFormData({ ...editFormData, pickupAddress: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Description / Storage Notes</label>
                                <textarea
                                    rows="3"
                                    className="form-textarea"
                                    value={editFormData.description || ''}
                                    onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    style={{ flex: 1 }}
                                    disabled={editLoading}
                                >
                                    {editLoading ? 'Saving...' : 'Save Changes'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setEditingDonation(null)}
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

export default MyDonations;
