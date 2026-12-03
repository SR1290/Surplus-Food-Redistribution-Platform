const mongoose = require("mongoose");

const pickupSchema = new mongoose.Schema(
    {
        donationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Donation",
            required: true
        },
        requestId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Request"
        },
        donorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        recipientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        pickupDate: {
            type: Date,
            required: [true, "Pickup date is required"]
        },
        pickupTime: {
            type: String,
            required: [true, "Pickup time is required"],
            default: "10:00 AM - 12:00 PM"
        },
        pickupAddress: {
            type: String,
            required: [true, "Pickup address is required"],
            trim: true
        },
        status: {
            type: String,
            enum: ["scheduled", "confirmed", "completed", "cancelled"],
            default: "scheduled"
        },
        notes: {
            type: String,
            default: ""
        },
        verificationCode: {
            type: String,
            default: () => Math.floor(100000 + Math.random() * 900000).toString()
        },
        completedAt: {
            type: Date
        }
    },
    {
        timestamps: true
    }
);

pickupSchema.index({ donationId: 1 });
pickupSchema.index({ donorId: 1 });
pickupSchema.index({ recipientId: 1 });
pickupSchema.index({ status: 1 });
pickupSchema.index({ pickupDate: 1 });

module.exports = mongoose.model("Pickup", pickupSchema);
