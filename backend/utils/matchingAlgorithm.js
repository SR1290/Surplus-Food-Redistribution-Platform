/**
 * FOOD CONNECT Smart Matching Algorithm
 * Calculates an explainable matching score (0-100%) between a Food Donation and a Recipient/Search Context.
 * 
 * Components (Total 100 pts):
 * 1. Distance / City Score (30 pts max)
 * 2. Category Match Score (25 pts max)
 * 3. Quantity & Capacity Score (20 pts max)
 * 4. Expiry Urgency Score (25 pts max)
 */

// Coordinates for sample Tamil Nadu / Indian cities for distance calculation
const CITY_COORDINATES = {
    "coimbatore": { lat: 11.0168, lng: 76.9558 },
    "chennai": { lat: 13.0827, lng: 80.2707 },
    "tiruppur": { lat: 11.1085, lng: 77.3411 },
    "salem": { lat: 11.6643, lng: 78.1460 },
    "erode": { lat: 11.3410, lng: 77.7172 },
    "madurai": { lat: 9.9252, lng: 78.1198 },
    "trichy": { lat: 10.7905, lng: 78.7047 }
};

// Haversine formula to compute approximate distance in km
function calculateDistanceKm(lat1, lon1, lat2, lon2) {
    if (!lat1 || !lon1 || !lat2 || !lon2) return 15; // default fallback moderate distance
    const R = 6371; // Earth radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c * 10) / 10;
}

/**
 * Calculate matching score between donation and recipient/user
 * @param {Object} donation 
 * @param {Object} recipient (User object or query preferences)
 * @returns {Object} { score: number, breakdown: object, summary: string }
 */
function calculateMatchScore(donation, recipient = {}) {
    let distanceScore = 20; // baseline
    let categoryScore = 20;
    let quantityScore = 18;
    let urgencyScore = 20;
    let distanceKm = 10;

    const donorCity = (donation.city || "").toLowerCase().trim();
    const recipientCity = (recipient.city || "").toLowerCase().trim();

    // 1. Distance Score (Max 30 pts)
    if (donorCity && recipientCity) {
        if (donorCity === recipientCity) {
            distanceScore = 30; // Same city -> Perfect distance score
            distanceKm = 5.2;
        } else {
            const donorCoord = CITY_COORDINATES[donorCity] || { lat: donation.latitude || 11.0168, lng: donation.longitude || 76.9558 };
            const recipCoord = CITY_COORDINATES[recipientCity] || { lat: recipient.latitude || 11.0168, lng: recipient.longitude || 76.9558 };
            distanceKm = calculateDistanceKm(donorCoord.lat, donorCoord.lng, recipCoord.lat, recipCoord.lng);

            if (distanceKm < 15) distanceScore = 28;
            else if (distanceKm < 40) distanceScore = 22;
            else if (distanceKm < 80) distanceScore = 15;
            else distanceScore = 8;
        }
    } else {
        distanceScore = 24;
    }

    // 2. Category Match Score (Max 25 pts)
    // Cooked Food, Bakery, Packaged Food have high priority for immediate consumption
    const cat = donation.foodCategory || "";
    if (["Cooked Food", "Bakery", "Packaged Food", "Dairy"].includes(cat)) {
        categoryScore = 25;
    } else if (["Fruits", "Vegetables"].includes(cat)) {
        categoryScore = 22;
    } else {
        categoryScore = 18;
    }

    // 3. Quantity Score (Max 20 pts)
    const qty = Number(donation.quantity) || 10;
    if (qty >= 10 && qty <= 250) {
        quantityScore = 20; // Ideal distribution batch size for typical shelters/NGOs
    } else if (qty > 250) {
        quantityScore = 17; // Large batch
    } else {
        quantityScore = 15; // Small batch
    }

    // 4. Expiry Urgency Score (Max 25 pts)
    // Foods with 3-12 hours remaining need quickest redistribution
    if (donation.expiryTime) {
        const now = new Date();
        const expiry = new Date(donation.expiryTime);
        const hoursLeft = (expiry - now) / (1000 * 60 * 60);

        if (hoursLeft <= 0) {
            urgencyScore = 0; // Expired
        } else if (hoursLeft <= 6) {
            urgencyScore = 25; // Urgent rescue needed
        } else if (hoursLeft <= 18) {
            urgencyScore = 23;
        } else if (hoursLeft <= 48) {
            urgencyScore = 18;
        } else {
            urgencyScore = 14;
        }
    }

    const totalScore = Math.min(100, Math.max(0, distanceScore + categoryScore + quantityScore + urgencyScore));

    let label = "Good Match";
    let color = "#10b981"; // green
    if (totalScore >= 85) {
        label = "Excellent Match";
        color = "#059669";
    } else if (totalScore >= 70) {
        label = "High Match";
        color = "#10b981";
    } else if (totalScore >= 50) {
        label = "Moderate Match";
        color = "#f59e0b"; // amber
    } else {
        label = "Low Match";
        color = "#ef4444"; // red
    }

    return {
        score: totalScore,
        label,
        color,
        distanceKm,
        breakdown: {
            distance: { score: distanceScore, max: 30, text: `${donorCity || 'Nearby'} (~${distanceKm} km)` },
            category: { score: categoryScore, max: 25, text: cat },
            quantity: { score: quantityScore, max: 20, text: `${qty} ${donation.quantityUnit || 'units'}` },
            urgency: { score: urgencyScore, max: 25, text: urgencyScore >= 23 ? 'High Priority Expiry' : 'Standard Window' }
        }
    };
}

module.exports = { calculateMatchScore, CITY_COORDINATES, calculateDistanceKm };
