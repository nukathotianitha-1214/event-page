import React, { useState } from "react";
import "./UserLogin.css";

const UserLogin = () => {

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

  const handleLogin = (e) => {

    e.preventDefault();

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (user) =>
        user.email === formData.email &&
        user.password === formData.password
    );

    if (validUser) {

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(validUser)
      );

      alert("User Login Success");

      window.location.href = "/user-dashboard";

    } else {

      alert("Invalid Credentials");
    }
  };

  return (

    <div className="user-login-container">

      <form
        className="user-login-form"
        onSubmit={handleLogin}
      >

        <h1>User Login</h1>

        <input
          type="email"
          placeholder="Enter Email"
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

export default UserLogin;