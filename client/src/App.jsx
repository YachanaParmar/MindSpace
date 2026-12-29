
import API from "./services/api";
import Assessment from "./pages/Assessment";
import Dashboard from "./pages/Dashboard";
import Onboarding from "./pages/Onboarding";
import Results from "./pages/Results";
import AdminDashboard from "./pages/AdminDashboard";

import { useState } from "react";

import {
  Brain,
  Heart,
  ArrowRight,
  Eye,
  EyeOff,
  Activity,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const currentPath = window.location.pathname;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const endpoint = isLogin ? "/auth/login" : "/auth/register";
      const response = await API.post(endpoint, formData);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      alert(response.data.message);

      const loggedInUser = response.data.user;

      window.location.href =
        loggedInUser.role === "admin"
          ? "/admin"
          : loggedInUser.onboardingCompleted
          ? "/dashboard"
          : "/onboarding";
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    }
  };

  // Public route
  if (currentPath === "/" || currentPath === "") {
    if (token) {
      window.location.replace(
        user.role === "admin"
          ? "/admin"
          : user.onboardingCompleted
          ? "/dashboard"
          : "/onboarding"
      );
      return null;
    }
  }

  // Protected routes
  const protectedRoutes = [
    "/dashboard",
    "/assessment",
    "/results",
    "/onboarding",
    "/admin",
  ];

  if (protectedRoutes.includes(currentPath)) {
    if (!token) {
      window.location.replace("/");
      return null;
    }

    // Admin route
    if (currentPath === "/admin") {
      if (user.role !== "admin") {
        window.location.replace("/dashboard");
        return null;
      }

      return <AdminDashboard />;
    }

    // Regular user routes
    // Regular user routes

// Allow users to complete onboarding first
if (currentPath === "/onboarding") {
  if (user.onboardingCompleted) {
    window.location.replace("/dashboard");
    return null;
  }

  return <Onboarding />;
}

// Redirect incomplete profiles to onboarding
if (!user.onboardingCompleted) {
  window.location.replace("/onboarding");
  return null;
}

    if (currentPath === "/dashboard") {
      return <Dashboard />;
    }

    if (currentPath === "/assessment") {
      return <Assessment />;
    }

    if (currentPath === "/results") {
      return <Results />;
    }
  }

  // Login and registration page
  return (
    <div className="app-container">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">
            <Brain size={23} />
          </div>
          <span>mindspace</span>
        </div>

        <div className="nav-tagline">
          <Heart size={15} />
          <span>Your wellbeing matters</span>
        </div>
      </header>

      <main className="main-content">
        <section className="welcome-section">
          <div className="welcome-label">
            <Sparkles size={15} />
            <span>A LITTLE TIME FOR YOURSELF</span>
          </div>

          <h1>
            Understand yourself.
            <br />
            <span>Live better.</span>
          </h1>

          <p className="welcome-description">
            Your everyday habits tell a story. Take a moment to
            understand your lifestyle, reflect on your wellbeing,
            and discover small ways to feel better.
          </p>

          <div className="feature-list">
            <div className="feature">
              <div className="feature-icon">
                <Activity size={19} />
              </div>
              <div>
                <h3>Lifestyle insights</h3>
                <p>Understand your daily habits and routines.</p>
              </div>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <Heart size={19} />
              </div>
              <div>
                <h3>Personal reflection</h3>
                <p>Make space for your physical and emotional wellbeing.</p>
              </div>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <ShieldCheck size={19} />
              </div>
              <div>
                <h3>Private and secure</h3>
                <p>Your personal information deserves care.</p>
              </div>
            </div>
          </div>

          <div className="quote">
            "Small steps every day lead to meaningful change."
          </div>
        </section>

        <section className="auth-section">
          <div className="auth-card">
            <div className="card-icon">
              <Brain size={25} />
            </div>

            <p className="card-eyebrow">WELCOME TO MINDSPACE</p>

            <h2>
              {isLogin ? "Welcome back" : "Create your account"}
            </h2>

            <p className="card-description">
              {isLogin
                ? "We're glad you're making time for yourself."
                : "Start your personal wellbeing journey today."}
            </p>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="form-group">
                  <label htmlFor="name">Full name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>

                <div className="password-wrapper">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <button type="submit" className="submit-button">
                {isLogin ? "Sign in" : "Create account"}
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="auth-switch">
              {isLogin
                ? "New to MindSpace?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? "Create an account" : "Sign in"}
              </button>
            </div>

            <div className="privacy-note">
              <ShieldCheck size={14} />
              <span>Your wellbeing journey starts in a safe space.</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 MindSpace</span>
        <span>Made with care for your wellbeing</span>
      </footer>
    </div>
  );
}

export default App;
