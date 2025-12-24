import User from "../models/User.js";

// GET PROFILE (Protected Route)
export const getProfile = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized: user not found in request",
      });
    }

    res.status(200).json({
      id: req.user._id,
      email: req.user.email,
      createdAt: req.user.createdAt,
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({
      message: "Failed to fetch user profile",
    });
  }
};
