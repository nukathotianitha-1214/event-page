import React, { useState } from "react";
import axios from "axios";
import "./AdminLogin.css";

const AdminLogin = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "https://brillon-tasks.onrender.com/api/auth/login",
        {
          email: formData.email,
          password: formData.password,
        }
      );

      // SAVE TOKEN

      localStorage.setItem(
        "adminToken",
        response.data.token
      );

      // SAVE ROLE

      localStorage.setItem(
        "adminLoggedIn",
        "true"
      );

      alert("Admin Login Success");

      window.location.href = "/admin-dashboard";

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <div className="admin-login-container">

      <form
        className="admin-login-form"
        onSubmit={handleLogin}
      >

        <h1>Admin Login</h1>

        <input
          type="email"
          placeholder="Enter Admin Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  );
};

export default AdminLogin;