
import React, { useEffect, useState } from "react";
import API from "../services/api";
import {
  Users,
  ClipboardList,
  TrendingUp,
  ShieldCheck,
  LogOut,
  LayoutDashboard,
  Activity,
  UserCheck,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/admin/dashboard", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setData(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load admin dashboard."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <Activity size={30} />
        <p>Preparing your dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-error">
        <ShieldCheck size={40} />
        <h2>Access unavailable</h2>
        <p>{error}</p>
        <button onClick={handleLogout}>Return to login</button>
      </div>
    );
  }

  if (!data || !data.statistics) {
    return (
      <div className="admin-error">
        <p>Unable to load dashboard information.</p>
        <button onClick={handleLogout}>Return to login</button>
      </div>
    );
  }

  const stats = data.statistics;

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <Activity size={23} />
          </div>
          <span>
            mindspace<span className="admin-brand-dot">.</span>
          </span>
        </div>

        <div className="admin-sidebar-label">MENU</div>

        <a href="#admin-overview" className="admin-nav-item active">
          <LayoutDashboard size={19} />
          <span>Overview</span>
        </a>

        <a href="#admin-assessments" className="admin-nav-item">
          <ClipboardList size={19} />
          <span>Assessments</span>
        </a>

        <div className="admin-sidebar-bottom">
          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Platform Admin</span>
            </div>
          </div>

          <button
            className="admin-sidebar-logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main" id="admin-overview">
        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">MindSpace / Overview</p>
            <h1>Admin Dashboard</h1>
            <p className="admin-subtitle">
              Platform overview and assessment activity.
            </p>
          </div>

          <div className="admin-topbar-right">
            <div className="admin-secure-badge">
              <ShieldCheck size={16} />
              Secure Admin Access
            </div>

            <button
              className="admin-top-logout"
              onClick={handleLogout}
            >
              <LogOut size={17} />
              Sign out
            </button>
          </div>
        </header>

        {/* Welcome */}
        <section className="admin-welcome">
          <div>
            <p>YOUR PLATFORM AT A GLANCE</p>
            <h2>Welcome to MindSpace Management</h2>
            <span>
              Monitor user activity and wellness assessment progress.
            </span>
          </div>

          <div className="admin-welcome-icon">
            <Activity size={35} />
          </div>
        </section>

        {/* Statistics */}
        <section className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="admin-stat-top">
              <div className="admin-stat-icon purple">
                <Users size={22} />
              </div>
              <ArrowUpRight size={18} className="admin-stat-arrow" />
            </div>
            <h2>{stats.totalUsers}</h2>
            <p>Total registered users</p>
            <span>Registered accounts</span>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-top">
              <div className="admin-stat-icon blue">
                <ClipboardList size={22} />
              </div>
              <ArrowUpRight size={18} className="admin-stat-arrow" />
            </div>
            <h2>{stats.completedAssessments}</h2>
            <p>Completed assessments</p>
            <span>Submitted assessments</span>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-top">
              <div className="admin-stat-icon green">
                <TrendingUp size={22} />
              </div>
              <ArrowUpRight size={18} className="admin-stat-arrow" />
            </div>
            <h2>
              {stats.averageScore}
              <small>/100</small>
            </h2>
            <p>Average wellness score</p>
            <span>Across completed assessments</span>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-top">
              <div className="admin-stat-icon orange">
                <UserCheck size={22} />
              </div>
              <ShieldCheck size={19} className="admin-stat-arrow" />
            </div>
            <h2>Protected</h2>
            <p>Admin-only access</p>
            <span>Role-based authorization</span>
          </div>
        </section>

        {/* Recent Assessments */}
        <section
          className="admin-section"
          id="admin-assessments"
        >
          <div className="admin-section-header">
            <div>
              <h2>Recent assessment submissions</h2>
              <p>
                Latest wellness assessments submitted by users.
              </p>
            </div>
            <div className="admin-section-icon">
              <ClipboardList size={21} />
            </div>
          </div>

          {data.recentAssessments.length === 0 ? (
            <div className="admin-empty">
              No assessment submissions yet.
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>USER</th>
                    <th>EMAIL</th>
                    <th>SCORE</th>
                    <th>CATEGORY</th>
                    <th>DATE</th>
                  </tr>
                </thead>

                <tbody>
                  {data.recentAssessments.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <div className="admin-user-cell">
                          <div className="admin-table-avatar">
                            <UserCheck size={16} />
                          </div>
                          <strong>
                            {item.user?.name || "Unknown user"}
                          </strong>
                        </div>
                      </td>

                      <td>{item.user?.email || "Unavailable"}</td>

                      <td>
                        <strong className="admin-score">
                          {item.scores?.overall ?? 0}/100
                        </strong>
                      </td>

                      <td>
                        <span
                          className={`admin-category ${
                            item.resultCategory === "Good Well-being"
                              ? "good"
                              : item.resultCategory === "Moderate Concerns"
                              ? "moderate"
                              : "attention"
                          }`}
                        >
                          {item.resultCategory}
                        </span>
                      </td>

                      <td>
                        <div className="admin-date">
                          <CalendarDays size={15} />
                          {new Date(item.createdAt).toLocaleDateString(
                            "en-IN"
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Registered Users */}
        <section className="admin-section">
          <div className="admin-section-header">
            <div>
              <h2>Registered users</h2>
              <p>
                Overview of accounts registered on MindSpace.
              </p>
            </div>
            <div className="admin-section-icon">
              <Users size={21} />
            </div>
          </div>

          {data.users.length === 0 ? (
            <div className="admin-empty">
              No registered users found.
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>NAME</th>
                    <th>EMAIL</th>
                    <th>ROLE</th>
                    <th>ONBOARDING</th>
                    <th>JOINED</th>
                  </tr>
                </thead>

                <tbody>
                  {data.users.map((item) => (
                    <tr key={item._id}>
                      <td>
                        <div className="admin-user-cell">
                          <div className="admin-table-avatar">
                            <UserCheck size={16} />
                          </div>
                          <strong>{item.name}</strong>
                        </div>
                      </td>

                      <td>{item.email}</td>

                      <td>
                        <span
                          className={`admin-role ${
                            item.role === "admin"
                              ? "admin-role-admin"
                              : ""
                          }`}
                        >
                          {item.role}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`admin-onboarding ${
                            item.onboardingCompleted
                              ? "completed"
                              : "pending"
                          }`}
                        >
                          {item.onboardingCompleted
                            ? "Completed"
                            : "Pending"}
                        </span>
                      </td>

                      <td>
                        {new Date(item.createdAt).toLocaleDateString(
                          "en-IN"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Footer */}
        <footer className="admin-footer">
          <span>© 2026 MindSpace</span>
          <span>
            Administrator panel · Your wellbeing matters.
          </span>
        </footer>
      </main>
    </div>
  );
}

export default AdminDashboard;
