
const User = require("../models/User");

const updateProfile = async (req, res) => {
  try {
    const { name, ageGroup, gender, occupation } = req.body;

    if (!name || !ageGroup) {
      return res.status(400).json({
        success: false,
        message: "Name and age group are required.",
      });
    }

    const validAgeGroups = ["13-17", "18-25", "26-40", "41-60", "60+"];

    if (!validAgeGroups.includes(ageGroup)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid age group.",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        name: name.trim(),
        ageGroup,
        gender: gender || "",
        occupation: occupation || "",
        onboardingCompleted: true,
      },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Profile completed successfully!",
      user,
    });
  } catch (error) {
    console.error("Profile update error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update profile.",
    });
  }
};

module.exports = { updateProfile };
