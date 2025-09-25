import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">&lt;/&gt; Developers Hub</div>
        <div className="nav-links">
          {/* Links to Register and Login pages */}
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      {/* Main Home Content */}
      <div className="home-content">
        <h1>Developers Hub</h1>
        <p>Create a developer profile/portfolio, share posts and get help from other developers</p>
        <div className="buttons">
          {/* Buttons linking to Register/Login */}
          <Link to="/register" className="btn signup-btn">Sign Up</Link>
          <Link to="/login" className="btn login-btn">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
