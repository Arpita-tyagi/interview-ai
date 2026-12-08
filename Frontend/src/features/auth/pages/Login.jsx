
import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import "../auth.form.scss";
import { useAuth } from '../hooks/useAuth';
import illustration from "../../../assets/login1.jpg";

const Login = () => {

  const { loading, handleLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleLogin({ email, password });
    navigate("/");
  };

  if (loading) {
    return (
      <main className="login-page">
        <h1>Loading....</h1>
      </main>
    );
  }

  return (
    <main className="login-page">

      {/* Left Panel */}
      <section className="login-visual">
        <div className="visual-content">
         

          <div className="illustration-wrapper">
            <img
              src={illustration}
              alt="Welcome illustration"
              className="login-illustration"
            />
          </div>

          <div className="visual-text">
            <h2>Ready to ace your next interview?</h2>
            <p>
              Practice smarter, build confidence, and take
              the next step towards your dream career.
            </p>
          </div>
        </div>
      </section>

      {/* Right Panel */}
      <section className="login-form-section">
        <div className="form-container">

          <div className="form-heading">
            <h1>Welcome Back!</h1>
            <p>Enter your details to continue your journey.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email address"
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
              />
            </div>

            <button type="submit" className="button primary-button">
              Login
            </button>

          </form>

          <p className="register-text">
            Don't have an account?
            <Link to="/register"> Register</Link>
          </p>

        </div>
      </section>

    </main>
  );
};

export default Login;
