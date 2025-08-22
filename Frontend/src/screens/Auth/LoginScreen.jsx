import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginScreen.css"; // Link the corrected CSS

export default function LoginScreen() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      localStorage.setItem("token", data.token);
      navigate("/chat"); // Redirect to chat
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="login-container">
      <div className="login-content">
        {/* Left: Branding/Features */}
        <div className="left-panel">
          <div className="logo">
            <div className="logo-icon">
              <i className="fas fa-comment-dots"></i>
            </div>
            ChatMate
          </div>
          <div className="welcome-text">
            <h1>Welcome Back!</h1>
            <p>Stay connected with your friends, anytime, anywhere.</p>
          </div>
          <div className="features">
            <div className="feature">
              <div className="feature-icon">
                <i className="fas fa-comments"></i>
              </div>
              <div>Real-time private & group chats</div>
            </div>
            <div className="feature">
              <div className="feature-icon">
                <i className="fas fa-photo-video"></i>
              </div>
              <div>Share photos, videos & files instantly</div>
            </div>
            <div className="feature">
              <div className="feature-icon">
                <i className="fas fa-lock"></i>
              </div>
              <div>End-to-end encrypted messages</div>
            </div>
          </div>
          <div className="graphic">
            <i className="fas fa-user-friends"></i>
          </div>
        </div>

        {/* Right: Login Form */}
        <div className="right-panel">
          <div className="login-box">
            <h2>Login to ChatMate</h2>
            <p>Enter your credentials to start chatting</p>
            {error && <div className="error-message">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="input-field"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  autoComplete="username"
                />
              </div>
              <div className="input-group password-toggle">
                <label htmlFor="password">Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  className="input-field"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  autoComplete="current-password"
                />
                <i
                  className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"} toggle-icon`}
                  onClick={togglePasswordVisibility}
                  aria-label="Toggle password visibility"
                  tabIndex={0}
                  role="button"
                ></i>
              </div>
              <div className="remember-forgot">
                <div className="remember">
                  <input type="checkbox" id="remember" disabled={isLoading} />
                  <label htmlFor="remember">Remember me</label>
                </div>
                <a href="#" className="forgot-password">Forgot Password?</a>
              </div>
              <button type="submit" className="login-button" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </form>
            <div className="register-text">
              New to ChatMate?{" "}
              <span onClick={() => navigate("/register")}>Create an account</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
