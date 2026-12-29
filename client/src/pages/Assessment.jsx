import React, { useState } from "react";
import API from "../services/api";

const questions = [
  // Emotional Well-being
  { id: "q1", category: "Emotional Well-being", question: "How often do you feel happy or content with your life?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q2", category: "Emotional Well-being", question: "How often do you feel sad or low?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q3", category: "Emotional Well-being", question: "How often do you feel confident about yourself?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q4", category: "Emotional Well-being", question: "How often do you feel lonely, even when others are around?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q5", category: "Emotional Well-being", question: "How often do you find it difficult to manage your emotions?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },

  // Stress & Anxiety
  { id: "q6", category: "Stress & Anxiety", question: "How often do you feel stressed by your daily responsibilities?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q7", category: "Stress & Anxiety", question: "How often do you worry excessively about things?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q8", category: "Stress & Anxiety", question: "How often do you find it difficult to relax?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q9", category: "Stress & Anxiety", question: "How often do you feel nervous or on edge?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q10", category: "Stress & Anxiety", question: "How often do you feel overwhelmed by everyday situations?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },

  // Sleep & Lifestyle
  { id: "q11", category: "Sleep & Lifestyle", question: "How many hours do you usually sleep each night?", options: ["Less than 5 hours", "5–6 hours", "7–8 hours", "9 or more hours"] },
  { id: "q12", category: "Sleep & Lifestyle", question: "How often do you have difficulty falling asleep?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q13", category: "Sleep & Lifestyle", question: "How often do you wake up feeling tired?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q14", category: "Sleep & Lifestyle", question: "How often do you exercise or engage in physical activity?", options: ["Never", "1–2 days a week", "3–4 days a week", "5 or more days a week"] },
  { id: "q15", category: "Sleep & Lifestyle", question: "How much time do you spend on screens each day?", options: ["Less than 2 hours", "2–4 hours", "4–6 hours", "More than 6 hours"] },

  // Social & Personal Life
  { id: "q16", category: "Social & Personal Life", question: "How comfortable are you sharing your problems with someone you trust?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q17", category: "Social & Personal Life", question: "How satisfied are you with your personal relationships?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q18", category: "Social & Personal Life", question: "How often do you feel supported by family or friends?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q19", category: "Social & Personal Life", question: "How satisfied are you with your work or studies?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q20", category: "Social & Personal Life", question: "How often do you make enough time for yourself?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },

  // General Mental Health
  { id: "q21", category: "General Mental Health", question: "How often do you have difficulty concentrating on tasks?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q22", category: "General Mental Health", question: "How often do you lose interest in activities you usually enjoy?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q23", category: "General Mental Health", question: "How often do you feel motivated to work toward your goals?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q24", category: "General Mental Health", question: "How often do you experience noticeable changes in your mood?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
  { id: "q25", category: "General Mental Health", question: "How often do you feel positive about your future?", options: ["Never", "Rarely", "Sometimes", "Often", "Always"] },
];

function Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestion === questions.length - 1;

  const selectAnswer = (answer) => {
    setAnswers((previous) => ({
      ...previous,
      [question.id]: answer,
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== questions.length) {
      alert("Please answer all 25 questions before submitting.");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      await API.post(
        "/assessments",
        { responses: answers },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      window.location.href = "/results";
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to submit your assessment. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="assessment-page">
      <div className="assessment-card">
        <p className="eyebrow">MINDSPACE WELLNESS ASSESSMENT</p>

        <h1>Let's understand how you've been feeling.</h1>
        <p className="assessment-intro">
          Take a moment to reflect on each question. There are no right or
          wrong answers.
        </p>

        <div className="assessment-progress-info">
          <span>Question {currentQuestion + 1} of 25</span>
          <span>{Math.round(progress)}% completed</span>
        </div>

        <div className="assessment-progress-track">
          <div
            className="assessment-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="assessment-category">{question.category}</p>

        <h2 className="assessment-question">{question.question}</h2>

        <div className="assessment-options">
          {question.options.map((option) => (
            <button
              type="button"
              key={option}
              className={`assessment-option ${
                answers[question.id] === option ? "selected" : ""
              }`}
              onClick={() => selectAnswer(option)}
            >
              <span className="option-indicator">
                {answers[question.id] === option ? "✓" : ""}
              </span>
              {option}
            </button>
          ))}
        </div>

        <div className="assessment-navigation">
          <button
            type="button"
            className="assessment-previous"
            onClick={handlePrevious}
            disabled={currentQuestion === 0 || loading}
          >
            Previous
          </button>

          {isLastQuestion ? (
            <button
              type="button"
              className="assessment-next"
              onClick={handleSubmit}
              disabled={!answers[question.id] || loading}
            >
              {loading ? "Submitting..." : "Submit assessment"}
            </button>
          ) : (
            <button
              type="button"
              className="assessment-next"
              onClick={handleNext}
              disabled={!answers[question.id]}
            >
              Next
            </button>
          )}
        </div>

        <p className="assessment-disclaimer">
          This assessment is for personal wellness reflection only. It does
          not provide a medical diagnosis.
        </p>
      </div>
    </div>
  );
}

export default Assessment;