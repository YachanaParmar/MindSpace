
const User = require("../models/User");
const Assessment = require("../models/Assessment");

// GET ADMIN DASHBOARD STATISTICS
const getAdminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const completedAssessments = await Assessment.countDocuments({
      resultCategory: {
        $in: ["Good Well-being", "Moderate Concerns", "Needs Attention"],
      },
    });

    const averageResult = await Assessment.aggregate([
      {
        $match: {
          resultCategory: {
            $in: ["Good Well-being", "Moderate Concerns", "Needs Attention"],
          },
        },
      },
      {
        $group: {
          _id: null,
          averageScore: { $avg: "$scores.overall" },
        },
      },
    ]);

    const recentAssessments = await Assessment.find({
      resultCategory: {
        $in: ["Good Well-being", "Moderate Concerns", "Needs Attention"],
      },
    })
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(10)
      .select("scores resultCategory createdAt user");

    const users = await User.find()
      .select("name email role onboardingCompleted createdAt")
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      statistics: {
        totalUsers,
        completedAssessments,
        averageScore: averageResult.length
          ? Math.round(averageResult[0].averageScore)
          : 0,
      },
      recentAssessments,
      users,
    });
  } catch (error) {
    console.error("Admin dashboard error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to load admin dashboard.",
    });
  }
};

module.exports = { getAdminDashboard };
