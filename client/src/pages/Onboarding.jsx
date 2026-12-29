
import React, { useState } from "react";
import API from "../services/api";

function Onboarding() {
  const savedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [formData, setFormData] = useState({
    name: savedUser.name || "",
    ageGroup: "",
    gender: "",
    occupation: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await API.put("/profile", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      localStorage.setItem("user", JSON.stringify(response.data.user));

      alert("Profile completed successfully!");

      window.location.href = "/assessment";
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to save your profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="onboarding-page">
      <div className="onboarding-card">
        <p className="eyebrow">WELCOME TO MINDSPACE</p>

        <h1>Let's get to know you.</h1>

        <p>
          Tell us a little about yourself before starting
          your wellness assessment.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>Age Group</label>
          <select
            name="ageGroup"
            value={formData.ageGroup}
            onChange={handleChange}
            required
          >
            <option value="">Select your age group</option>
            <option value="13-17">13–17 Years</option>
            <option value="18-25">18–25 Years</option>
            <option value="26-40">26–40 Years</option>
            <option value="41-60">41–60 Years</option>
            <option value="60+">60+ Years</option>
          </select>

          <label>Gender (Optional)</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Prefer not to say</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Other">Other</option>
          </select>

          <label>Occupation (Optional)</label>
          <input
            type="text"
            name="occupation"
            value={formData.occupation}
            onChange={handleChange}
            placeholder="Student, Working professional, etc."
          />

          <button type="submit" disabled={loading}>
            {loading ? "Saving profile..." : "Continue to assessment"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Onboarding;
