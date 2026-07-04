import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/global.css";
import {
  FaUserMd,
  FaCalendarCheck,
  FaShieldAlt,
  FaHospital,
} from "react-icons/fa";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <nav className="landing-navbar">
        <div className="landing-logo">
          <FaHospital />
          <span>Book A Doctor</span>
        </div>

        <div className="landing-nav-links">
          <button onClick={() => navigate("/login")}>Login</button>
          <button onClick={() => navigate("/register")}>Register</button>
        </div>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-badge">Healthcare Appointment Management System</p>

          <h1>
            Book Your Doctor <br />
            Appointment Easily
          </h1>

          <p className="hero-description">
            A modern MERN stack healthcare platform for patients, doctors and
            administrators to manage appointments, profiles and medical records.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn" onClick={() => navigate("/login")}>
              Book Appointment
            </button>

            <button className="secondary-btn" onClick={() => navigate("/register")}>
              Create Account
            </button>
          </div>
        </div>

        <div className="hero-image-card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3774/3774299.png"
            alt="Healthcare"
          />
        </div>
      </section>

      <section className="feature-section">
        <div className="feature-card">
          <FaUserMd />
          <h3>Find Doctors</h3>
          <p>Search doctors by name, specialization and hospital.</p>
        </div>

        <div className="feature-card">
          <FaCalendarCheck />
          <h3>Book Appointments</h3>
          <p>Schedule, cancel and reschedule appointments easily.</p>
        </div>

        <div className="feature-card">
          <FaShieldAlt />
          <h3>Secure System</h3>
          <p>JWT authentication with patient, doctor and admin roles.</p>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;