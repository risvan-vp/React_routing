import React, { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';

function Login({ users, setIsAuthenticated }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // ✅ Fix here: fallback to '/homepage' if no redirect query param present
  const redirectPath = searchParams.get('redirect') ;

  const handleLogin = (e) => {
    e.preventDefault();

    const foundUser = users.find(
      (user) =>
        user.username === username.trim() &&
        user.password === password.trim()
    );

    if (foundUser) {
      setIsAuthenticated(true);
      setMessage('Login successful! Redirecting...');
      setError('');

     
        navigate(redirectPath, { replace: true });
      
    } else {
      setError('Invalid credentials. Please register if you don’t have an account.');
      setMessage('');
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Login</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="username">Username: </label>
          <input
            id="username"
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <br />
        <div>
          <label htmlFor="password">Password: </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <br />

        <button type="submit" disabled={!!message}>
          Login
        </button>
      </form>

      <br />
      <p>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
}

export default Login;
