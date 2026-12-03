const requireRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Not authenticated"
            });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Forbidden: Access restricted to [${roles.join(", ")}] roles. Your role is '${req.user.role}'`
            });
        }

        next();
    };
};

const requireDonor = (req, res, next) => {
    if (!req.user || (req.user.role !== "donor" && req.user.role !== "admin")) {
        return res.status(403).json({
            success: false,
            message: "Access restricted to food donors."
        });
    }
    next();
};

const requireRecipient = (req, res, next) => {
    if (!req.user || (req.user.role !== "recipient" && req.user.role !== "admin")) {
        return res.status(403).json({
            success: false,
            message: "Access restricted to food recipients / NGOs."
        });
    }
    next();
};

const requireAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Access restricted to system administrators."
        });
    }
    next();
};

module.exports = {
    requireRole,
    requireDonor,
    requireRecipient,
    requireAdmin
};
