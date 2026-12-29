
import React, { useEffect, useState } from "react";
import API from "../services/api";
import {
  LayoutDashboard,
  ClipboardList,
  History,
  User,
  LogOut,
  Heart,
  Moon,
  Activity,
  Droplets,
  ArrowRight,
  Sparkles,
  CalendarDays,
} from "lucide-react";

function Dashboard() {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchAssessments = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/assessments", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setAssessments(response.data.assessments || []);
      } catch (error) {
        console.error("Error fetching assessments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAssessments();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const completedAssessments = assessments.filter(
    (item) =>
      item.scores &&
      item.resultCategory &&
      item.resultCategory !== "Pending"
  );

  const latestAssessment = completedAssessments[0];

  const categories = [
    { key: "emotional", label: "Emotional Well-being" },
    { key: "stressAnxiety", label: "Stress & Anxiety" },
    { key: "sleepLifestyle", label: "Sleep & Lifestyle" },
    { key: "socialPersonal", label: "Social & Personal" },
    { key: "generalMentalHealth", label: "General Mental Health" },
  ];

  const recommendations = latestAssessment?.recommendations || [];

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>
          mindspace<span>.</span>
        </h2>

        <p className="sidebar-label">MENU</p>

        <nav>
          <a className="active" href="#overview">
            <LayoutDashboard size={18} /> Overview
          </a>

          <a href="/assessment">
            <ClipboardList size={18} /> Assessments
          </a>

          <a href="#assessment-history">
            <History size={18} /> History
          </a>

          <a href="#profile">
            <User size={18} /> My Profile
          </a>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={18} /> Sign out
        </button>
      </aside>

      {/* Main Content */}
      <main className="dashboard-main" id="overview">
        <header className="dashboard-header">
          <div>
            <p className="eyebrow">YOUR PERSONAL WELLNESS SPACE</p>
            <h1>Welcome, {user.name || "there"}!</h1>
            <p>Every small step towards yourself matters.</p>
          </div>

          <div className="profile-circle">
            {(user.name || "U").charAt(0).toUpperCase()}
          </div>
        </header>

        {/* Welcome Banner */}
        <section className="welcome-banner">
          <div>
            <p>TAKE A MOMENT FOR YOURSELF</p>
            <h2>How have you been feeling lately?</h2>
            <span>
              Check in with your everyday habits and discover opportunities
              to care for yourself.
            </span>

            <button
              onClick={() => (window.location.href = "/assessment")}
            >
              Start your assessment <ArrowRight size={17} />
            </button>
          </div>

          <div className="banner-icon">
            <Heart size={76} strokeWidth={1.2} />
          </div>
        </section>

        {/* Wellness Overview */}
        <section className="overview-section">
          <div className="section-heading">
            <div>
              <h2>Your wellness overview</h2>
              <p>Your latest assessment at a glance.</p>
            </div>
          </div>

          <div className="overview-grid">
            <div className="overview-card">
              <div className="card-icon"><Activity /></div>
              <h3>
                {latestAssessment
                  ? `${latestAssessment.scores.overall}/100`
                  : "--"}
              </h3>
              <p>Overall wellness score</p>
            </div>

            <div className="overview-card">
              <div className="card-icon"><ClipboardList /></div>
              <h3>{completedAssessments.length}</h3>
              <p>Completed assessments</p>
            </div>

            <div className="overview-card">
              <div className="card-icon"><Heart /></div>
              <h3>
                {latestAssessment
                  ? latestAssessment.resultCategory
                  : "Not assessed"}
              </h3>
              <p>Latest wellness category</p>
            </div>

            <div className="overview-card">
              <div className="card-icon"><CalendarDays /></div>
              <h3>
                {latestAssessment
                  ? new Date(latestAssessment.createdAt).toLocaleDateString(
                      "en-IN",
                      { day: "numeric", month: "short", year: "numeric" }
                    )
                  : "No assessment"}
              </h3>
              <p>Last assessment date</p>
            </div>
          </div>
        </section>

        {/* Category Scores */}
        {latestAssessment && (
          <section className="dashboard-category-section">
            <div className="section-heading">
              <div>
                <h2>Your category scores</h2>
                <p>Explore your latest scores across five areas.</p>
              </div>
            </div>

            {categories.map((category) => {
              const score =
                latestAssessment.scores[category.key] ?? 0;

              return (
                <div className="dashboard-category-item" key={category.key}>
                  <div className="dashboard-category-heading">
                    <strong>{category.label}</strong>
                    <strong>{score}/100</strong>
                  </div>

                  <div className="dashboard-category-track">
                    <div
                      className="dashboard-category-fill"
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* Recommendations */}
        {latestAssessment && (
          <section className="dashboard-recommendations">
            <h2>Your gentle reminders</h2>

            {recommendations.map((item, index) => (
              <p key={index}>
                <strong>{index + 1}.</strong> {item}
              </p>
            ))}
          </section>
        )}

        {/* Everyday Wellbeing */}
        <section className="overview-section">
          <div className="section-heading">
            <div>
              <h2>Everyday well-being</h2>
              <p>Small habits that can support your daily routine.</p>
            </div>
          </div>

          <div className="overview-grid">
            <div className="overview-card">
              <div className="card-icon"><Moon /></div>
              <h3>Sleep</h3>
              <p>Maintain a consistent sleeping routine.</p>
            </div>

            <div className="overview-card">
              <div className="card-icon"><Activity /></div>
              <h3>Physical activity</h3>
              <p>Make time for regular daily movement.</p>
            </div>

            <div className="overview-card">
              <div className="card-icon"><Droplets /></div>
              <h3>Hydration</h3>
              <p>Remember to drink water throughout the day.</p>
            </div>

            <div className="overview-card">
              <div className="card-icon"><Sparkles /></div>
              <h3>Mindfulness</h3>
              <p>Make space for reflection and relaxation.</p>
            </div>
          </div>
        </section>

        {/* Assessment History */}
        <section className="recent-section" id="assessment-history">
          <h2>Your assessment journey</h2>

          {loading ? (
            <p>Loading your assessment history...</p>
          ) : completedAssessments.length === 0 ? (
            <div className="empty-state">
              <ClipboardList size={32} />
              <h3>Your journey begins here</h3>
              <p>You haven't completed an assessment yet.</p>

              <button
                onClick={() => (window.location.href = "/assessment")}
              >
                Begin your first assessment
              </button>
            </div>
          ) : (
            <div className="dashboard-history-list">
              {completedAssessments.map((item, index) => (
                <div className="dashboard-history-item" key={item._id}>
                  <div>
                    <h3>Wellness assessment #{completedAssessments.length - index}</h3>
                    <p>
                      {new Date(item.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                    <span>{item.resultCategory}</span>
                  </div>

                  <strong className="dashboard-history-score">
                    {item.scores.overall}/100
                  </strong>
                </div>
              ))}
            </div>
          )}

          <button
            className="dashboard-retake-button"
            onClick={() => (window.location.href = "/assessment")}
          >
            Complete another assessment <ArrowRight size={17} />
          </button>
        </section>

        {/* My Profile */}
        <section className="recent-section" id="profile">
          <h2>My Profile</h2>
          <p>Your personal information and account details.</p>

          <div className="overview-grid">
            <div className="overview-card">
              <div className="card-icon"><User /></div>
              <h3>{user.name || "Not available"}</h3>
              <p>Full name</p>
            </div>

            <div className="overview-card">
              <div className="card-icon"><User /></div>
              <h3>{user.email || "Not available"}</h3>
              <p>Email address</p>
            </div>

            <div className="overview-card">
              <div className="card-icon"><CalendarDays /></div>
              <h3>{user.ageGroup || "Not provided"}</h3>
              <p>Age group</p>
            </div>

            <div className="overview-card">
              <div className="card-icon"><User /></div>
              <h3>{user.gender || "Not provided"}</h3>
              <p>Gender</p>
            </div>

            <div className="overview-card">
              <div className="card-icon"><Activity /></div>
              <h3>{user.occupation || "Not provided"}</h3>
              <p>Occupation</p>
            </div>
          </div>
        </section>

        <footer className="dashboard-footer">
          MindSpace · Your wellbeing matters.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
