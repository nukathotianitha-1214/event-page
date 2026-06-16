import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";

const AdminDashboard = () => {

  // ADMIN CHECK

  useEffect(() => {

    const isAdmin =
      localStorage.getItem("adminLoggedIn");

    if (!isAdmin) {

      window.location.href = "/admin-login";
    }

  }, []);

  // STATES

  const [registrations, setRegistrations] =
    useState([]);

  const [users, setUsers] =
    useState([]);

  const [userForm, setUserForm] =
    useState({
      name: "",
      email: "",
    });

  // LOAD DATA

  useEffect(() => {

    // USERS

    const storedUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    setUsers(storedUsers);

    // REGISTRATIONS

    const storedRegistrations =
      JSON.parse(localStorage.getItem("registrations")) || [];

    setRegistrations(storedRegistrations);

  }, []);

  // INPUT CHANGE

  const handleChange = (e) => {

    setUserForm({
      ...userForm,
      [e.target.name]: e.target.value,
    });
  };

  // CREATE USER

  const createUser = (e) => {

    e.preventDefault();

    // TEMP PASSWORD

    const tempPassword =
      Math.random().toString(36).slice(-8);

    // NEW USER

    const newUser = {

      id: Date.now(),

      name: userForm.name,

      email: userForm.email,

      password: tempPassword,
    };

    // OLD USERS

    const oldUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    // ADD USER

    oldUsers.push(newUser);

    // SAVE

    localStorage.setItem(
      "users",
      JSON.stringify(oldUsers)
    );

    // UPDATE STATE

    setUsers(oldUsers);

    // ALERT

    alert(
      `User Created Successfully

Email: ${userForm.email}

Temporary Password: ${tempPassword}`
    );

    // CLEAR FORM

    setUserForm({
      name: "",
      email: "",
    });
  };

  // LOGOUT

  const handleLogout = () => {

    localStorage.removeItem("adminLoggedIn");

    localStorage.removeItem("adminToken");

    window.location.href = "/admin-login";
  };

  return (

    <div className="dashboard-container">

      {/* TOP BAR */}

      <div className="admin-top-bar">

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

      {/* TITLE */}

      <h1 className="dashboard-title">
        Admin Dashboard
      </h1>

      {/* STATS */}

      <div className="stats-container">

        <div className="stat-card">

          <h2>Total Registrations</h2>

          <p>{registrations.length}</p>

        </div>

        <div className="stat-card">

          <h2>Total Users</h2>

          <p>{users.length}</p>

        </div>

      </div>

      {/* CREATE USER */}

      <div className="create-user-container">

        <h2>Create User</h2>

        <form onSubmit={createUser}>

          <input
            type="text"
            placeholder="Enter Name"
            name="name"
            value={userForm.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            placeholder="Enter Email"
            name="email"
            value={userForm.email}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Create User
          </button>

        </form>

      </div>

      {/* USERS TABLE */}

      <div className="table-container">

        <h2 className="users-heading">
          All Users
        </h2>

        <table>

          <thead>

            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Temporary Password</th>
            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr key={user.id}>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>{user.password}</td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* REGISTRATIONS */}

      <div className="table-container">

        <h2 className="users-heading">
          Event Registrations
        </h2>

        <table>

          <thead>

            <tr>
              <th>Student Name</th>
              <th>Email</th>
              <th>Event</th>
              <th>Category</th>
            </tr>

          </thead>

          <tbody>

            {registrations.map((item) => (

              <tr key={item._id}>

                <td>{item.studentName}</td>

                <td>{item.email}</td>

                <td>{item.eventId?.name}</td>

                <td>{item.eventId?.category}</td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default AdminDashboard;