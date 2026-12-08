
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { useAuth } from '../hooks/useAuth';
import '../auth.form.scss';
import illustration from '../../../assets/image.png';

const Register = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { loading, handleRegister } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleRegister({ username, email, password });
    navigate("/");
  };

  if (loading) {
    return (
      <main className="register-page">
        <h1>Loading...</h1>
      </main>
    );
  }

  return (
    <main className="register-page">

      <div className="register-shell">

        {/* LEFT PANEL */}
        <section className="register-visual">
          <div className="register-intro">
            <span className="register-eyebrow">
              YOUR NEXT CHAPTER
            </span>

            <h1>
              Start building your interview confidence.
            </h1>

            <p>
              Create your account and take the first step
              towards becoming interview-ready.
            </p>
          </div>
{/* Illustration blends directly into the background */}
          <img
            src={illustration}
            alt="Woman working on a laptop"
            className="register-illustration"
          />
          
    <p className="register-visual-footer">
            Prepare. Practice. Progress.
          </p>
        </section>
       

        {/* RIGHT PANEL */}
        <section className="register-form-section">

          <div className="register-form-container">

            <div className="register-heading">
              <span className="register-eyebrow">
                GET STARTED
              </span>

              <h2>Create Account</h2>

              <p>
                Enter your details to get started.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="input-group">
                <label htmlFor="username">Username</label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  type="text"
                  id="username"
                  name="username"
                  placeholder="Choose a username"
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="email">Email Address</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  required
                />
              </div>

              <div className="input-group">
                <label htmlFor="password">Password</label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Create a password"
                  required
                />
              </div>

              <button
                type="submit"
                className="button primary-button"
              >
                Create Account
                <span> →</span>
              </button>

            </form>

            <p className="register-login-text">
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>

          </div>

        </section>

      </div>

    </main>
  );
};

export default Register;
