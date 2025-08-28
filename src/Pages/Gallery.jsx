import React, { useState } from 'react';
import './Gallery.css';
import Logo from '../assets/Logo.png';
import abc from '../assets/abc.JPG';

const photos = [Logo, abc, Logo, abc, Logo, abc, Logo, abc, Logo, abc];

const Gallery = ({ users }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    const foundUser = users.find(
      (user) => user.username === username && user.password === password
    );

    if (foundUser) {
      setIsAuthenticated(true);
      setMessage('Login successful! Showing more photos...');
      setError('');
      setShowLogin(false);
    } else {
      setError('Invalid credentials. Please register if you don’t have an account.');
      setMessage('');
    }
  };

  const publicPhotos = photos.slice(0, 5);
  const privatePhotos = photos.slice(5);

  return (
    <div className="gallery-page">
      <h2>Gallery</h2>

      {/* Public Gallery */}
      <h4>Public Gallery</h4>
      <div className="gallery-grid">
        {publicPhotos.map((img, index) => (
          <div key={index} className="gallery-item">
            <img src={img} alt={`Public Photo ${index + 1}`} />
          </div>
        ))}
      </div>

      {/* "See More" Button */}
      {!isAuthenticated && !showLogin && (
        <div className="see-more">
          <button className="btn btn-secondary mt-3" onClick={() => setShowLogin(true)}>
            Login to See More
          </button>
        </div>
      )}

      {/* Login Form */}
      {!isAuthenticated && showLogin && (
        <div className="login-section mt-3">
          {message && <p style={{ color: 'green' }}>{message}</p>}
          {error && <p style={{ color: 'red' }}>{error}</p>}

          <form onSubmit={handleLogin} className="login-form">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary btn-sm mt-2">
              Login
            </button>
          </form>
        </div>
      )}

      {/* Members-Only Gallery */}
      {isAuthenticated && (
        <>
          <hr className="my-4" />
          
          <div className="gallery-grid">
            {privatePhotos.map((img, index) => (
              <div key={index} className="gallery-item">
                <img src={img} alt={`Private Photo ${index + 6}`} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Gallery;
