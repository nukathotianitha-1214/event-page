import React, { useEffect, useState } from "react";
import "./UserDashboard.css";

const UserDashboard = () => {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const loggedInUser =
      JSON.parse(localStorage.getItem("loggedInUser"));

    if (!loggedInUser) {

      window.location.href = "/user-login";
    }

    setUser(loggedInUser);

  }, []);

  const handleLogout = () => {

    localStorage.removeItem("loggedInUser");

    window.location.href = "/user-login";
  };

  return (

    <div className="user-dashboard">

      <div className="user-top-bar">

        <h1>User Dashboard</h1>

        <button onClick={handleLogout}>
          Logout
        </button>

      </div>

      {user && (

        <div className="profile-card">

          <h2>User Profile</h2>

          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Password:</strong> {user.password}
          </p>

        </div>
      )}

    </div>
  );
};

export default UserDashboard;