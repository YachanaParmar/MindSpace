const mongoose = require("mongoose");

const assessmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    responses: {
      type: Map,
      of: String,
      required: true,
    },

    scores: {
      overall: { type: Number, default: 0 },
      emotional: { type: Number, default: 0 },
      stressAnxiety: { type: Number, default: 0 },
      sleepLifestyle: { type: Number, default: 0 },
      socialPersonal: { type: Number, default: 0 },
      generalMentalHealth: { type: Number, default: 0 },
    },

    resultCategory: {
      type: String,
      default: "Pending",
    },

    recommendations: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assessment", assessmentSchema);