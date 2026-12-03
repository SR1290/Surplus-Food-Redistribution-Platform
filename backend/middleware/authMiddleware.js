const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {
        try {
            token = req.headers.authorization.split(" ")[1];
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET || "foodconnect_jwt_secret_key_super_secure_2026_mca_project"
            );

            req.user = await User.findById(decoded.id).select("-password");

            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: "User not found or account no longer exists."
                });
            }

            next();
        } catch (error) {
            console.error("Auth Token Verification Error:", error.message);
            return res.status(401).json({
                success: false,
                message: "Not authorized, invalid or expired token."
            });
        }
    } else {
        return res.status(401).json({
            success: false,
            message: "Not authorized, no Bearer token provided."
        });
    }
};

module.exports = { protect };
