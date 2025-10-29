import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [user, setUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  // Check if the user is logged in
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <nav className="navbar">
      <div id="navbar">
        {/* Logo wrapped in Link for navigation */}
        <Link to="/">
          <img id="imgone" src="/assets/samplelogo.jpg" alt="logo" />
        </Link>

        <div className="navbar_elements">
          <Link id="a4" to="/">
            <h2>Home</h2>
          </Link>
          <Link id="a1" to="/about">
            <h2>About</h2>
          </Link>
          <Link id="a3" to="/contact">
            <h2>ContactUs</h2>
          </Link>
          <Link id="a2" to="/help">
            <h2>Help</h2>
          </Link>

          {/* Profile or Login */}
          {user ? (
            <div className="profile-container">
              <div
                className="profile-avatar"
                onClick={() => setShowProfile((prev) => !prev)}
                title="View Profile"
              >
                {user.profilePicture ? (
                  <img src={user.profilePicture} alt="Profile" />
                ) : (
                  <span>
                    {user.first_name[0].toUpperCase()}
                    {user.last_name[0].toUpperCase()}
                  </span>
                )}
              </div>

              {showProfile && (
                <div className="profile-card">
                  <p><strong>{user.first_name} {user.last_name}</strong></p>
                  <p>{user.email}</p>
                  <hr />
                  <Link to="/dashboard" className="profile-option">Dashboard</Link>
                  <Link to="/settings" className="profile-option">Settings</Link>
                  <button onClick={handleLogout} className="logout-button">Logout</button>
                  <button onClick={() => setShowProfile(false)} className="close-button">Close</button>
                </div>
              )}
            </div>
          ) : (
            <Link id="a5" to="/login">
              <h2>Login</h2>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
