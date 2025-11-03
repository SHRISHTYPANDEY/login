import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  // Accessing user details and logout function
  const { user, logout } = useContext(AuthContext);

  // useNavigate hook from React Router for navigation
  const navigate = useNavigate();

  // Function to handle user logout
  const handleLogout = () => {
    logout(); 
    navigate("/login"); // Redirects to login page after logout
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Welcome, {user?.email}</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
