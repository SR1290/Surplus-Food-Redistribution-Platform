const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [6, "Password must be at least 6 characters"]
        },
        phone: {
            type: String,
            trim: true,
            default: ""
        },
        address: {
            type: String,
            trim: true,
            default: ""
        },
        city: {
            type: String,
            trim: true,
            default: "Coimbatore"
        },
        role: {
            type: String,
            enum: ["donor", "recipient", "admin"],
            default: "donor",
            required: true
        },
        // For recipient or organizational donor
        organizationName: {
            type: String,
            trim: true,
            default: ""
        },
        organizationType: {
            type: String,
            trim: true,
            default: ""
        },
        // For donor
        donorType: {
            type: String,
            trim: true,
            default: ""
        },
        profileImage: {
            type: String,
            default: ""
        },
        isVerified: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

// Indexes for performance
userSchema.index({ role: 1 });
userSchema.index({ city: 1 });
userSchema.index({ createdAt: -1 });

module.exports = mongoose.model("User", userSchema);