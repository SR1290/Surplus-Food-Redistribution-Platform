import React, { useEffect, useState, useCallback } from 'react';
import * as donationService from '../services/donationService';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';
import FoodCard from '../components/FoodCard';
import Loading from '../components/Loading';
import {
    Search,
    Filter,
    MapPin,
    SlidersHorizontal,
    Sparkles,
    Utensils,
    Clock,
    X
} from 'lucide-react';

const AvailableFood = () => {
    const { user } = useAuth();
    const { showToast } = useNotification();

    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);

    // Search & Filter State
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [city, setCity] = useState(user?.city || 'All');
    const [urgentOnly, setUrgentOnly] = useState(false);
    const [sortBy, setSortBy] = useState('matchScore');
    const [minQuantity, setMinQuantity] = useState('');

    const fetchDonations = useCallback(async () => {
        setLoading(true);
        try {
            const params = {
                search: search || undefined,
                category: category !== 'All' ? category : undefined,
                city: city !== 'All' ? city : undefined,
                urgentOnly: urgentOnly ? 'true' : undefined,
                sortBy: sortBy,
                minQuantity: minQuantity || undefined,
                userCity: user?.city || 'Coimbatore'
            };

            const res = await donationService.getDonations(params);
            if (res.success) {
                setDonations(res.data);
            }
        } catch (error) {
            showToast('Failed to fetch surplus food listings', 'error');
        } finally {
            setLoading(false);
        }
    }, [search, category, city, urgentOnly, sortBy, minQuantity, user?.city, showToast]);

    useEffect(() => {
        const debounce = setTimeout(() => {
            fetchDonations();
        }, 300);
        return () => clearTimeout(debounce);
    }, [fetchDonations]);

    const categories = [
        'All',
        'Cooked Food',
        'Bakery',
        'Fruits',
        'Vegetables',
        'Packaged Food',
        'Dairy',
        'Beverages',
        'Other'
    ];

    const resetFilters = () => {
        setSearch('');
        setCategory('All');
        setCity('All');
        setUrgentOnly(false);
        setSortBy('matchScore');
        setMinQuantity('');
    };

    return (
        <div style={{ padding: '36px 0 80px', background: 'var(--bg-page)' }}>
            <div className="container">
                {/* Catalog Header */}
                <div style={{ marginBottom: '28px' }}>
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
                        marginBottom: '8px'
                    }}>
                        <Sparkles size={14} /> AI-Powered Proximity & Compatibility Matcher
                    </div>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: '800' }}>
                        Browse Available Surplus Food
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
                        Real-time verified surplus food from hotels, banquets, and restaurants ready for NGO collection.
                    </p>
                </div>

                {/* Filter and Search Bar */}
                <div className="card" style={{ padding: '24px', marginBottom: '32px' }}>
                    {/* Search & Location Bar */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1.4fr 0.8fr 0.8fr',
                        gap: '14px',
                        marginBottom: '18px'
                    }} className="search-filter-grid">
                        <div style={{ position: 'relative' }}>
                            <Search
                                size={18}
                                color="var(--text-muted)"
                                style={{ position: 'absolute', left: '14px', top: '14px' }}
                            />
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Search by food name, description, donor..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{ paddingLeft: '40px' }}
                            />
                        </div>

                        {/* City / Hub Filter */}
                        <div style={{ position: 'relative' }}>
                            <MapPin
                                size={18}
                                color="var(--text-muted)"
                                style={{ position: 'absolute', left: '14px', top: '14px' }}
                            />
                            <select
                                className="form-select"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                style={{ paddingLeft: '40px' }}
                            >
                                <option value="All">All Tamil Nadu Hubs</option>
                                <option value="Coimbatore">Coimbatore</option>
                                <option value="Chennai">Chennai</option>
                                <option value="Tiruppur">Tiruppur</option>
                                <option value="Salem">Salem</option>
                                <option value="Erode">Erode</option>
                                <option value="Madurai">Madurai</option>
                                <option value="Trichy">Trichy</option>
                            </select>
                        </div>

                        {/* Sort By */}
                        <div>
                            <select
                                className="form-select"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="matchScore">Best Smart Match (AI)</option>
                                <option value="expirySoon">Expiring Soonest (Urgent)</option>
                                <option value="newest">Newly Listed First</option>
                                <option value="quantityHigh">Highest Quantity</option>
                            </select>
                        </div>
                    </div>

                    {/* Category Filter Pills */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        overflowX: 'auto',
                        paddingBottom: '6px'
                    }}>
                        <span style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                            Category:
                        </span>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                style={{
                                    padding: '6px 14px',
                                    borderRadius: 'var(--radius-full)',
                                    border: '1px solid',
                                    borderColor: category === cat ? 'var(--primary)' : 'var(--border-color)',
                                    background: category === cat ? 'var(--primary-light)' : '#ffffff',
                                    color: category === cat ? 'var(--primary-dark)' : 'var(--text-main)',
                                    fontWeight: '700',
                                    fontSize: '0.82rem',
                                    cursor: 'pointer',
                                    whiteSpace: 'nowrap',
                                    transition: 'all var(--transition-fast)'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Additional Toggles */}
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        marginTop: '16px',
                        paddingTop: '16px',
                        borderTop: '1px solid var(--border-color)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', fontWeight: '600', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={urgentOnly}
                                    onChange={(e) => setUrgentOnly(e.target.checked)}
                                    style={{ width: '16px', height: '16px', accentColor: '#ef4444' }}
                                />
                                <span style={{ color: '#b91c1c' }}>🚨 Urgent Rescue Only (&lt;8 hrs left)</span>
                            </label>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Min Meals:</span>
                                <input
                                    type="number"
                                    className="form-input"
                                    placeholder="e.g. 20"
                                    value={minQuantity}
                                    onChange={(e) => setMinQuantity(e.target.value)}
                                    style={{ width: '90px', padding: '6px 10px', fontSize: '0.85rem' }}
                                />
                            </div>
                        </div>

                        {(search || category !== 'All' || city !== 'All' || urgentOnly || minQuantity) && (
                            <button
                                onClick={resetFilters}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    background: 'none',
                                    border: 'none',
                                    color: '#ef4444',
                                    fontSize: '0.85rem',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                }}
                            >
                                <X size={15} /> Reset All Filters
                            </button>
                        )}
                    </div>
                </div>

                {/* Results Count & Grid */}
                <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Showing <strong>{donations.length}</strong> surplus food listing{donations.length !== 1 ? 's' : ''}
                    </span>
                </div>

                {loading ? (
                    <Loading text="Filtering surplus food listings..." />
                ) : donations.length === 0 ? (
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
                            <Utensils size={28} />
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>No surplus food matches your criteria</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px', maxWidth: '420px', margin: '6px auto 20px' }}>
                            Try adjusting your search keywords, clearing regional city filters, or removing the urgent filter.
                        </p>
                        <button onClick={resetFilters} className="btn btn-outline btn-sm">
                            Clear All Filters
                        </button>
                    </div>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '24px'
                    }}>
                        {donations.map((donation) => (
                            <FoodCard key={donation._id} donation={donation} />
                        ))}
                    </div>
                )}
            </div>

            <style>{`
                @media (max-width: 850px) {
                    .search-filter-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
};

export default AvailableFood;
