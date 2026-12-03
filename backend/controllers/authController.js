const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Helper to generate JWT
const generateToken = (id) => {
    return jwt.sign(
        { id },
        process.env.JWT_SECRET || "foodconnect_jwt_secret_key_super_secure_2026_mca_project",
        { expiresIn: "30d" }
    );
};

// @desc   Register a new user (donor, recipient, admin)
// @route  POST /api/auth/register
// @access Public
const registerUser = async (req, res, next) => {
    try {
        const {
            name,
            email,
            password,
            phone,
            address,
            city,
            role,
            organizationName,
            organizationType,
            donorType
        } = req.body;

        // Validation
        if (!name || !email || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields: name, email, password, and role."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters long."
            });
        }

        const validRoles = ["donor", "recipient", "admin"];
        if (!validRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid role specified. Role must be 'donor', 'recipient', or 'admin'."
            });
        }

        // Check if user already exists
        const userExists = await User.findOne({ email: email.toLowerCase() });
        if (userExists) {
            return res.status(409).json({
                success: false,
                message: "Email address is already registered. Please login instead."
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            phone: phone || "",
            address: address || "",
            city: city || "Coimbatore",
            role,
            organizationName: organizationName || "",
            organizationType: organizationType || "",
            donorType: donorType || "",
            isVerified: role === "donor" || role === "recipient" ? true : true // Active for demo
        });

        const token = generateToken(user._id);

        res.status(201).json({
            success: true,
            message: "Registration successful!",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone,
                address: user.address,
                city: user.city,
                organizationName: user.organizationName,
                organizationType: user.organizationType,
                donorType: user.donorType,
                isVerified: user.isVerified,
                token
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Authenticate user & get token
// @route  POST /api/auth/login
// @access Public
const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide both email and password."
            });
        }

        // Find user by email
        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const token = generateToken(user._id);

        res.status(200).json({
            success: true,
            message: "Login successful!",
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone,
                address: user.address,
                city: user.city,
                organizationName: user.organizationName,
                organizationType: user.organizationType,
                donorType: user.donorType,
                isVerified: user.isVerified,
                profileImage: user.profileImage,
                token
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc   Get current logged in user
// @route  GET /api/auth/me
// @access Private
const getMe = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id).select("-password");
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User profile fetched",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    registerUser,
    loginUser,
    getMe
};
