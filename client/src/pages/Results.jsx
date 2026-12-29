import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import API from "../services/api";

function Results() {
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/assessments", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const latest = response.data.assessments?.[0];

        if (!latest?.scores) {
          setError("No completed assessment results were found.");
        } else {
          setAssessment(latest);
        }
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your results."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, []);

  const handleDashboard = () => {
    window.location.href = "/dashboard";
  };

  if (loading) {
    return <div className="results-page"><p>Loading your results...</p></div>;
  }

  if (error) {
    return (
      <div className="results-page">
        <div className="results-card">
          <h2>Results unavailable</h2>
          <p>{error}</p>
          <button onClick={handleDashboard}>Go to Dashboard</button>
        </div>
      </div>
    );
  }

  const scores = assessment.scores;

  const categoryData = [
    { category: "Emotional", score: scores.emotional },
    { category: "Stress & Anxiety", score: scores.stressAnxiety },
    { category: "Sleep & Lifestyle", score: scores.sleepLifestyle },
    { category: "Social & Personal", score: scores.socialPersonal },
    { category: "General Mental Health", score: scores.generalMentalHealth },
  ];

  const getCategoryColor = (score) => {
    if (score >= 70) return "#66866b";
    if (score >= 45) return "#d3a45d";
    return "#c87870";
  };

  return (
    <div className="results-page">
      <div className="results-container">
        <div className="results-header">
          <p className="eyebrow">YOUR MINDSPACE SUMMARY</p>
          <h1>Your wellness snapshot</h1>
          <p>
            Thank you for taking time to reflect on your everyday
            experiences. Here is a summary of your responses.
          </p>
        </div>

        <div className="overall-score-card">
          <div>
            <p className="score-label">Overall wellness score</p>
            <div className="score-number">
              {scores.overall}<span>/100</span>
            </div>
            <p className="result-category">
              {assessment.resultCategory}
            </p>
          </div>
          <div className="score-description">
            Your score is a summary of your questionnaire responses. It is
            intended for personal reflection, not clinical assessment.
          </div>
        </div>

        <section className="results-section">
          <h2>Your category scores</h2>
          <p className="section-description">
            Explore how you responded across five areas of everyday well-being.
          </p>

          <div className="category-score-grid">
            {categoryData.map((item) => (
              <div className="category-score-card" key={item.category}>
                <div className="category-score-heading">
                  <span>{item.category}</span>
                  <strong>{item.score}/100</strong>
                </div>
                <div className="category-score-track">
                  <div
                    className="category-score-fill"
                    style={{
                      width: `${item.score}%`,
                      background: getCategoryColor(item.score),
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="results-section chart-section">
          <h2>Wellness overview</h2>
          <div className="results-chart">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={categoryData}
                margin={{ top: 15, right: 10, left: 0, bottom: 55 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="category"
                  angle={-20}
                  textAnchor="end"
                  interval={0}
                  tick={{ fontSize: 11 }}
                />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar
                  dataKey="score"
                  name="Wellness score"
                  fill="#66866b"
                  radius={[7, 7, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="results-section">
          <h2>Gentle suggestions for you</h2>
          <p className="section-description">
            Small, manageable habits can support everyday well-being.
          </p>

          <div className="recommendations-list">
            {assessment.recommendations?.map((recommendation, index) => (
              <div className="recommendation-item" key={index}>
                <span className="recommendation-number">
                  {index + 1}
                </span>
                <p>{recommendation}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="results-disclaimer">
          <strong>A gentle reminder</strong>
          <p>
            MindSpace provides general wellness information for personal
            reflection. It does not provide a medical diagnosis or replace
            professional mental health support. The scoring method is
            illustrative and has not been clinically validated.
          </p>
        </div>

        <div className="results-actions">
          <button onClick={handleDashboard}>Go to Dashboard</button>
          <button
            className="results-secondary-button"
            onClick={() => (window.location.href = "/assessment")}
          >
            Retake assessment
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;