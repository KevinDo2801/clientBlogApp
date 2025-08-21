import React, { useState, useContext } from 'react';
import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/authContext.jsx';

function Login() {
  const [inputs, setInputs] = useState({
    usernameOrEmail: "",
    password: "",
  });
  const [err, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const {currentUser, login} = useContext(AuthContext);

  useEffect(() => {
    if (currentUser) {
      navigate("/");
    }
  }, [currentUser]);

  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Basic client-side validation
    if (!inputs.usernameOrEmail || !inputs.password) {
      setError("Please enter both username/email and password.");
      return;
    }

    setLoading(true);
    try {
      await login(inputs);
      setInputs({ usernameOrEmail: "", password: "" });
      navigate("/");
    } catch (err) {
      console.error("Login error:", err);
      if (err.response) {
        // Server responded with error status
        setError(err.response.data || `Server error: ${err.response.status}`);
      } else if (err.request) {
        // Request was made but no response received
        setError("Cannot connect to server. Please check if the server is running.");
      } else {
        // Something else happened
        setError("An unexpected error occurred during login");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth">
      <h1>Login</h1>
      <form onSubmit={handleSubmit} id="login-form" autoComplete="on">
        <input
          required
          type="text"
          placeholder="username or email"
          name="usernameOrEmail"
          value={inputs.usernameOrEmail}
          onChange={handleChange}
          autoComplete="username"
        />
        <input
          required
          type="password"
          placeholder="password"
          name="password"
          value={inputs.password}
          onChange={handleChange}
          autoComplete="current-password"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
        {err && <p style={{ color: 'red' }}>{typeof err === 'string' ? err : 'An error occurred'}</p>}
        <span>
          Don't have an account? <Link to="/register">Register</Link>
        </span>
      </form>
    </div>
  );
}

export default Login;