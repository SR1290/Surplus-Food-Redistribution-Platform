const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
    {
        donationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Donation",
            required: true
        },
        recipientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        donorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        requestedQuantity: {
            type: Number,
            required: true,
            min: 1
        },
        quantityUnit: {
            type: String,
            default: "meals"
        },
        message: {
            type: String,
            trim: true,
            default: ""
        },
        status: {
            type: String,
            enum: ["pending", "approved", "rejected", "cancelled", "completed"],
            default: "pending"
        },
        requestedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

requestSchema.index({ donationId: 1 });
requestSchema.index({ recipientId: 1 });
requestSchema.index({ donorId: 1 });
requestSchema.index({ status: 1 });
requestSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Request", requestSchema);
