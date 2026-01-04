import React, { useState } from "react";
import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faLock,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

//👉 npm install axios is used to talk to your server easily
//👉 You can use fetch, but axios is better for real projects

import axios from "axios";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!username || !email || !password) {
    setErrors({
      username: !username ? "Enter username" : "",
      email: !email ? "Enter email" : "",
      password: !password ? "Enter password" : ""
    });
    return;
  }

  try {
    const response = await axios.post(
      "http://localhost:8081/api/users/register",
      {
        username,
        email,
        password
      },
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    toast.success("Registration successful");

    setUsername("");
    setEmail("");
    setPassword("");

    // save response (your API returns user directly)
    localStorage.setItem("user", JSON.stringify(response.data));

    navigate("/dashboard/dashboardhome");

  } catch (error: any) {
    toast.error(error.response?.data?.message || "Something went wrong");
  }
};

 const handleRegisterv1 = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!username || !email || !password) {
    setErrors({ username: !username ? "Enter username" : "", email: !email ? "Enter email" : "", password: !password ? "Enter password" : "" });
    return;
  }

  try {
    const response = await axios.post("http://localhost:3001/api/users", {
      username,
      email,
      password,
    });

      toast.success("Registration successful");
    setUsername("");
    setEmail("");
    setPassword("");

      // Redirect to dashboard
      localStorage.setItem("user", JSON.stringify(response.data.user));
  navigate("/dashboard/dashboardhome"); // <-- change path to your dashboard route
  } catch (error: any) {
     // Friendly toast
  toast.error(error.response?.data?.error || "Something went wrong");
  }
};


  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">

        {/* Left Image */}
        <div className="col-md-6 d-none d-md-flex align-items-center justify-content-center bgloginscreen bgimage"></div>

        {/* Right Form */}
        <div className="col-md-6">
          <div className="logindesign">
 <div className="login-right">
                <div className="login-card">
            <div className="loginlogostyle">
              <img
                src="/login-logo.png"
                alt="Food Menu Management System"
                className="mb-3 loginscreenlogo"
              />
            </div>

            <form onSubmit={handleRegister}>

              {/* Username */}
              <div className="form-group mb-3">
                <label className="mb-2 d-flex align-items-center">
                  <FontAwesomeIcon icon={faUser} className="me-2 iconcolor" />
                  Username
                </label>
                <input
                  type="text"
                  className="form-control logininstyle"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => {
    setUsername(e.target.value);
    setErrors(prev => ({ ...prev, username: "" })); // clear username error
  }}
                />
                {errors.username && (
                  <small className="text-danger">{errors.username}</small>
                )}
              </div>

              {/* Email */}
              <div className="form-group mb-3">
                <label className="mb-2 d-flex align-items-center">
                  <FontAwesomeIcon icon={faEnvelope} className="me-2 iconcolor" />
                  Email
                </label>
                <input
                  type="email"
                  className="form-control logininstyle"
                  placeholder="Enter email"
                  value={email}
                 onChange={(e) => {
  setEmail(e.target.value);
  setErrors(prev => ({ ...prev, email: "" }));
}}
                />
                {errors.email && (
                  <small className="text-danger">{errors.email}</small>
                )}
              </div>

              {/* Password */}
              <div className="form-group mb-3">
                <label className="mb-2 d-flex align-items-center">
                  <FontAwesomeIcon icon={faLock} className="me-2 iconcolor" />
                  Password
                </label>
                <input
                  type="password"
                  className="form-control logininstyle"
                  placeholder="Enter password"
                  value={password}
                 onChange={(e) => {
  setPassword(e.target.value);
  setErrors(prev => ({ ...prev, password: "" }));
}}
                />
                {errors.password && (
                  <small className="text-danger">{errors.password}</small>
                )}
              </div>

              {/* Register Button */}
              <div className="form-group mb-3">
                <button type="submit" className="loginbnstyle">
                  <FontAwesomeIcon icon={faUserPlus} className="me-2" />
                  Register
                </button>
              </div>

              {/* Login Link */}
              <div className="text-center mt-3">
                <span>Already have an account? </span>
                <Link to="/" className="reglinkstyle">
                  Login
                </Link>
              </div>

            </form>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
