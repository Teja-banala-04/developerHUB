import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import AddReview from "./components/AddReview";
// import ReviewPage from "./components/ReviewPage";


function App() {
  const token = localStorage.getItem("loginToken");

  return (
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
       <Route
          path="/dashboard"
          element={token ? <Dashboard/> : <Navigate to="/login" />}
        />
         <Route path="/addReview/:id" element={<AddReview />} />
    
      </Routes>

  );
}

export default App;
