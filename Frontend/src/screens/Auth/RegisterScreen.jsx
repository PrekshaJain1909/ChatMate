import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterScreen.css";

export default function RegisterScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Registration failed");

      if (data.token) localStorage.setItem("token", data.token);

      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-content">
        {/* LEFT PANEL */}
        <div className="left-panel">
          <div className="logo">
            <div className="logo-icon">
              <i className="fas fa-comment-dots"></i>
            </div>
            ChatMate
          </div>
          <div className="welcome-text">
            <h1>Join ChatMate Today!</h1>
            <p>Connect with friends and family in real-time</p>
          </div>
          <div className="features">
            <div className="feature">
              <div className="feature-icon">
                <i className="fas fa-lock"></i>
              </div>
              <div>End-to-end encrypted messaging</div>
            </div>
            <div className="feature">
              <div className="feature-icon">
                <i className="fas fa-video"></i>
              </div>
              <div>High-quality video and voice calls</div>
            </div>
            <div className="feature">
              <div className="feature-icon">
                <i className="fas fa-share-alt"></i>
              </div>
              <div>Share photos, videos and documents</div>
            </div>
          </div>
          <div className="chat-bubbles">
            <div className="bubble">Join us on ChatMate!</div>
            <div className="bubble">Stay connected with loved ones</div>
            <div className="bubble">Sign up now! 🚀</div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          <div className="register-box">
            <h2>Create Your Account</h2>
            <p>Join thousands of users on ChatMate</p>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit}>
              {/* NAME */}
              <div className="input-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="input-field"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
                <i className="fas fa-user input-icon"></i>
              </div>

              {/* EMAIL */}
              <div className="input-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="input-field"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
                <i className="fas fa-envelope input-icon"></i>
              </div>

              {/* PASSWORD */}
              <div className="input-group password-toggle">
                <label htmlFor="password">Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  className="input-field"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
                <i className="fas fa-lock input-icon"></i>
                <i
                  className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"} toggle-icon`}
                  onClick={() => setShowPassword(!showPassword)}
                ></i>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="input-group password-toggle">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  className="input-field"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                />
                <i className="fas fa-lock input-icon"></i>
                <i
                  className={`fas ${showConfirmPassword ? "fa-eye-slash" : "fa-eye"} toggle-icon`}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                ></i>
              </div>

              {/* REGISTER BUTTON */}
              <button type="submit" className="register-button" disabled={isLoading}>
                {isLoading ? (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                    <i className="fas fa-spinner fa-spin"></i> Creating Account...
                  </div>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            {/* TERMS */}
            <div className="terms-text">
              By registering, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
            </div>

            {/* DIVIDER */}
            <div className="divider">
              <span>Or sign up with</span>
            </div>

            {/* SOCIAL LOGIN */}
            <div className="social-login">
              <div className="social-btn">
                <i className="fab fa-google"></i>
              </div>
              <div className="social-btn">
                <i className="fab fa-facebook-f"></i>
              </div>
              <div className="social-btn">
                <i className="fab fa-apple"></i>
              </div>
            </div>

            {/* LOGIN LINK */}
            <div className="login-text">
              Already have an account?{" "}
              <span onClick={() => navigate("/login")}>Login now</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
