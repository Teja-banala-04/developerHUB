import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import './Dashboard.css';

export default function AddReview() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [rating, setRating] = useState("");
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/allProfiles`, { headers: { token } });
        const selected = res.data.find(p => p._id === id);
        setProfile(selected);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProfile();
  }, [id, token]);

  // Just make sure taskworker is the profile ID and rating is a number
const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!rating) {
      setError("Please enter a rating");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/addreview",
        { taskworker: id, rating: Number(rating) },
        { headers: { token } }
      );
      navigate("/dashboard", { state: { activeSection: "myReviews" } });
    } catch (err) {
      setError(err.response?.data?.message || "Error submitting review");
    }
};


  if (!profile) return <h2>Loading profile...</h2>;

  return (
    <div className="content">
      <div className="profiles">
        <div className="profile-card">
          <h2>Add Review for {profile.fullname}</h2>
          <form onSubmit={handleSubmit}>
            <label>Rating (1-5)</label>
            <input 
              type="number" 
              value={rating} 
              onChange={(e) => setRating(e.target.value)} 
              min="1" 
              max="5"
              required
            />
            {error && <p style={{ color: "red" }}>{error}</p>}
            <button type="submit" className="review-btn">Submit Review</button>
          </form>
        </div>
      </div>
    </div>
  );
}
