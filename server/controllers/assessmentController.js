const Assessment = require("../models/Assessment");

const answerScores = {
  Never: 0,
  Rarely: 1,
  Sometimes: 2,
  Often: 3,
  Always: 4,
};

// Questions where a higher frequency indicates better well-being.
const positiveQuestions = [
  "q1", "q3", "q16", "q17", "q18", "q19", "q20", "q23", "q25",
];

// Questions where a higher frequency indicates a concern.
const negativeQuestions = [
  "q2", "q4", "q5", "q6", "q7", "q8", "q9", "q10",
  "q12", "q13", "q21", "q22", "q24",
];

const categories = {
  emotional: ["q1", "q2", "q3", "q4", "q5"],
  stressAnxiety: ["q6", "q7", "q8", "q9", "q10"],
  sleepLifestyle: ["q11", "q12", "q13", "q14", "q15"],
  socialPersonal: ["q16", "q17", "q18", "q19", "q20"],
  generalMentalHealth: ["q21", "q22", "q23", "q24", "q25"],
};

const calculateQuestionScore = (questionId, answer) => {
  if (questionId === "q11") {
    const scores = {
      "Less than 5 hours": 0,
      "5–6 hours": 2,
      "7–8 hours": 4,
      "9 or more hours": 3,
    };
    return scores[answer];
  }

  if (questionId === "q14") {
    const scores = {
      Never: 0,
      "1–2 days a week": 1,
      "3–4 days a week": 3,
      "5 or more days a week": 4,
    };
    return scores[answer];
  }

  if (questionId === "q15") {
    const scores = {
      "Less than 2 hours": 4,
      "2–4 hours": 3,
      "4–6 hours": 2,
      "More than 6 hours": 0,
    };
    return scores[answer];
  }

  if (positiveQuestions.includes(questionId)) {
    return answerScores[answer];
  }

  if (negativeQuestions.includes(questionId)) {
    return 4 - answerScores[answer];
  }

  return 0;
};

const calculateCategoryScore = (questionIds, responses) => {
  const total = questionIds.reduce((sum, questionId) => {
    return sum + calculateQuestionScore(questionId, responses[questionId]);
  }, 0);

  return Math.round((total / (questionIds.length * 4)) * 100);
};

const createAssessment = async (req, res) => {
  try {
    const { responses } = req.body;

    if (!responses || typeof responses !== "object" || Array.isArray(responses)) {
      return res.status(400).json({
        success: false,
        message: "Please provide your assessment responses.",
      });
    }

    const questionIds = Array.from(
      { length: 25 },
      (_, index) => `q${index + 1}`
    );

    const validAnswers = [
      "Never",
      "Rarely",
      "Sometimes",
      "Often",
      "Always",
      "Less than 5 hours",
      "5–6 hours",
      "7–8 hours",
      "9 or more hours",
      "1–2 days a week",
      "3–4 days a week",
      "5 or more days a week",
      "Less than 2 hours",
      "2–4 hours",
      "4–6 hours",
      "More than 6 hours",
    ];

    const hasAllAnswers = questionIds.every((id) =>
      Object.prototype.hasOwnProperty.call(responses, id)
    );

    if (!hasAllAnswers) {
      return res.status(400).json({
        success: false,
        message: "Please answer all 25 questions.",
      });
    }

    const hasInvalidAnswers = questionIds.some(
      (id) => !validAnswers.includes(responses[id])
    );

    if (hasInvalidAnswers) {
      return res.status(400).json({
        success: false,
        message: "One or more answers are invalid.",
      });
    }

    const scores = {};

    for (const [category, ids] of Object.entries(categories)) {
      scores[category] = calculateCategoryScore(ids, responses);
    }

    const categoryScores = Object.values(scores);

    scores.overall = Math.round(
      categoryScores.reduce((sum, score) => sum + score, 0) /
        categoryScores.length
    );

    let resultCategory = "Needs Attention";

    if (scores.overall >= 70) {
      resultCategory = "Good Well-being";
    } else if (scores.overall >= 45) {
      resultCategory = "Moderate Concerns";
    }

    const recommendations = [];

    if (scores.emotional < 70) {
      recommendations.push(
        "Try journaling your feelings and making time for activities you enjoy."
      );
    }

    if (scores.stressAnxiety < 70) {
      recommendations.push(
        "Consider short breathing exercises, regular breaks, and manageable daily goals."
      );
    }

    if (scores.sleepLifestyle < 70) {
      recommendations.push(
        "Try maintaining a consistent sleep schedule, limiting late-night screen use, and including regular physical activity."
      );
    }

    if (scores.socialPersonal < 70) {
      recommendations.push(
        "Consider spending time with supportive people and sharing your thoughts with someone you trust."
      );
    }

    if (scores.generalMentalHealth < 70) {
      recommendations.push(
        "Break larger tasks into smaller steps and make time for activities that interest you."
      );
    }

    if (recommendations.length === 0) {
      recommendations.push(
        "Continue maintaining healthy routines, meaningful connections, and regular self-care."
      );
    }

    const assessment = await Assessment.create({
      user: req.user._id,
      responses: new Map(Object.entries(responses)),
      scores,
      resultCategory,
      recommendations,
    });

    res.status(201).json({
      success: true,
      message: "Assessment saved successfully!",
      assessment,
    });
  } catch (error) {
    console.error("Assessment creation error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to save assessment.",
    });
  }
};

const getAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: assessments.length,
      assessments,
    });
  } catch (error) {
    console.error("Assessment fetching error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch assessments.",
    });
  }
};

module.exports = {
  createAssessment,
  getAssessments,
};