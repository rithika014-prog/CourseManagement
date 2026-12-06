import User from "../models/User.js";

const authorizeRoles = (...allowedRoles) => {
    return async (req, res, next) => {
        try {
            const user = await User.findById(req.user.id).select("role");

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            if (!allowedRoles.includes(user.role)) {
                return res.status(403).json({
                    message: "Access denied. Insufficient permissions."
                });
            }

            next();

        } catch (error) {
            next(error);
        }
    };
};

export default authorizeRoles;