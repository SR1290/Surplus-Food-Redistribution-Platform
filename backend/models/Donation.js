const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
    {
        donorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        foodName: {
            type: String,
            required: [true, "Food name is required"],
            trim: true
        },
        foodCategory: {
            type: String,
            enum: [
                "Cooked Food",
                "Bakery",
                "Fruits",
                "Vegetables",
                "Packaged Food",
                "Dairy",
                "Beverages",
                "Other"
            ],
            required: [true, "Food category is required"]
        },
        description: {
            type: String,
            trim: true,
            default: ""
        },
        urgency: {
            type: String,
            enum: ["low", "medium", "high"],
            default: "low"
        },
        quantity: {
            type: Number,
            required: [true, "Quantity is required"],
            min: [1, "Quantity must be at least 1"]
        },
        quantityUnit: {
            type: String,
            enum: ["meals", "kg", "boxes", "liters", "packets", "items"],
            default: "meals"
        },
        preparedAt: {
            type: Date,
            default: Date.now
        },
        expiryTime: {
            type: Date,
            required: [true, "Expiry time is required"]
        },
        pickupStartTime: {
            type: Date
        },
        pickupEndTime: {
            type: Date
        },
        pickupAddress: {
            type: String,
            required: [true, "Pickup address is required"],
            trim: true
        },
        city: {
            type: String,
            trim: true,
            default: "Coimbatore"
        },
        latitude: {
            type: Number,
            default: 11.0168 // Default TN Coordinates (e.g. Coimbatore)
        },
        longitude: {
            type: Number,
            default: 76.9558
        },
        image: {
            type: String,
            default: ""
        },
        status: {
            type: String,
            enum: [
                "available",
                "requested",
                "approved",
                "scheduled",
                "picked_up",
                "completed",
                "expired",
                "cancelled"
            ],
            default: "available"
        },
        claimedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        }
    },
    {
        timestamps: true
    }
);

// Indexes
donationSchema.index({ donorId: 1 });
donationSchema.index({ status: 1 });
donationSchema.index({ foodCategory: 1 });
donationSchema.index({ expiryTime: 1 });
donationSchema.index({ city: 1 });
donationSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Donation", donationSchema);
