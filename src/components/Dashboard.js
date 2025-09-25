import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import './Dashboard.css';

export default function Dashboard() {
  const [allProfiles, setAllProfiles] = useState([]);
  const [myProfile, setMyProfile] = useState(null);
  const [myReviews, setMyReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("dashboard");

  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const config = { headers: { token } };

  useEffect(() => {
    if (location.state?.activeSection) setActiveSection(location.state.activeSection);
  }, [location.state]);

  useEffect(() => {
    const fetchData = async () => {
      if (!token) { navigate("/login"); return; }
      try {
        const [profilesRes, myProfileRes, reviewsRes] = await Promise.all([
          axios.get("http://localhost:5000/allProfiles", config),
          axios.get("http://localhost:5000/myprofile", config),
          axios.get("http://localhost:5000/myreview", config)
        ]);

        setAllProfiles(profilesRes.data);
        setMyProfile(myProfileRes.data);
        setMyReviews(reviewsRes.data);
        setLoading(false);
      } catch (err) {
        console.error(err.response?.data || err);
        setLoading(false);
      }
    };
    fetchData();
  }, [token, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) return <h2 className="content">Loading...</h2>;

  return (
    <div className="dashboard">
      <div className="header">
        <h1>Dashboard</h1>
        <div>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="content">
        <div style={{ marginBottom: '20px' }}>
          <button className={`review-btn ${activeSection === "dashboard" ? "active" : ""}`} onClick={() => setActiveSection("dashboard")}>Dashboard</button>
          <button className={`review-btn ${activeSection === "myProfile" ? "active" : ""}`} onClick={() => setActiveSection("myProfile")}>My Profile</button>
          <button className={`review-btn ${activeSection === "allProfiles" ? "active" : ""}`} onClick={() => setActiveSection("allProfiles")}>All Profiles</button>
          <button className={`review-btn ${activeSection === "myReviews" ? "active" : ""}`} onClick={() => setActiveSection("myReviews")}>My Reviews</button>
        </div>

        {activeSection === "dashboard" && <h2>Welcome, {myProfile.fullname}!</h2>}

        {activeSection === "myProfile" && (
          <div className="profiles">
            <div className="profile-card">
              <div className="avatar"></div>
              <h3>{myProfile.fullname}</h3>
              <p className="skill">{myProfile.skill}</p>
              <p className="email">{myProfile.email}</p>
              <p className="email">{myProfile.mobile}</p>
            </div>
          </div>
        )}

        {activeSection === "allProfiles" && (
          <div className="profiles">
            {allProfiles.map(profile => (
              <div key={profile._id} className="profile-card">
                <div className="avatar"></div>
                <h3>{profile.fullname}</h3>
                <p className="skill">{profile.skill}</p>
                <p className="email">{profile.email}</p>
                <button 
                  className="review-btn" 
                  onClick={() => navigate(`/addReview/${profile._id}`)}
                >
                  Add Review
                </button>
              </div>
            ))}
          </div>
        )}

        {activeSection === "myReviews" && (
  <div className="profiles">
    {myReviews.length > 0 ? (
      myReviews.map(review => (
        <div key={review._id} className="profile-card">
          <h3>Reviewed: {review.taskworker.fullname}</h3>
          <p className="skill">Email: {review.taskworker.email}</p>
          <p className="skill">Skill: {review.taskworker.skill}</p>
          <p className="skill">Rating: {review.rating}</p>
        </div>
      ))
    ) : <p>No reviews yet.</p>}
  </div>
)}

      </div>
    </div>
  );
}
