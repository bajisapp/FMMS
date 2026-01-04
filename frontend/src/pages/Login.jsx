import React from "react";
import { Link } from "react-router-dom";
//useState is used to store and update data inside a React component.
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faRightToBracket,
} from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

   // AFTER ✅
const handleLogin = async (e) => {
  e.preventDefault();
  
  let newErrors = {};

  if (!email) newErrors.email = "Please enter username / email";
  if (!password) newErrors.password = "Please enter password";

  setErrors(newErrors);

  if (Object.keys(newErrors).length !== 0) return;

  try {
    const response = await axios.post("http://localhost:8081/api/auth/login", { email, password });

    toast.success("Login successful!");
    // after successful login
    //localStorage.setItem("token", JSON.stringify(response.data));

    // ✅ store token only
    localStorage.setItem("token", response.data.token);
   // ✅ store user info
// store full user
localStorage.setItem(
  "user",
  JSON.stringify({
    username: response.data.username,
    email: response.data.email
  })
);
    console.log("LOGIN RESPONSE:", response.data);
    navigate("/dashboard/dashboardhome", { replace: true });
  } catch (error) {
    toast.error(error.response?.data?.error || "Something went wrong");
  }
};


  return (
       <div className="container-fluid vh-100 bg-designportal">
      <div className="row h-100">
           <div className="col-md-6 d-none d-md-flex 
                        align-items-center justify-content-center bgloginscreen bgimage
                        ">
          <div className="text-center">
         {/*  <img
              src="/logo-foodmanagementsystem.png"
              alt="Food Menu Management System"
              width="120"
              className="mb-3"
            /> */}  
            
          </div>
        </div>
        <div className="col-md-6">
            <div className='logindesign'>
                <div className="login-right">
                <div className="login-card">


                <div className='loginlogostyle'>
        <img
      src="/login-logo.png" 
      alt="Food Menu Management System"
     
      className="mb-3 loginscreenlogo"
    />
    </div>
      <form onSubmit={handleLogin}>
       <div className="form-group">
        <label htmlFor="exampleInputEmail1" className="mb-2"> <FontAwesomeIcon icon={faUser} className="  iconcolor " /> Username</label>
          <input
          value={email}
          onChange={(e) => setEmail(e.target.value)} type="email" className="form-control logininstyle mb-2" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email" ></input>
        {errors.email && (
                  <small className="text-danger">{errors.email}</small>
                )}
       </div>
               <div className="form-group ">
        <label htmlFor="exampleInputEmail1" className="mb-2"> <FontAwesomeIcon icon={faLock} className="  iconcolor " /> Password</label>
              <input
              value={password}
              onChange={(e) => setPassword(e.target.value)} type="password" className="form-control logininstyle mb-2" id="exampleInputPassword1" placeholder="Password"></input>
      {errors.password && (
                  <small className="text-danger">{errors.password}</small>
                )}
     
        </div>
          <div className="form-group">
             <button type="submit" className="loginbnstyle">
                 <FontAwesomeIcon icon={faRightToBracket} className="me-2" />
                 Login</button>
          </div>
             {/* Register Link */}
              <div className="text-center mt-3">
                <span>Don’t have an account? </span>
                <Link to="/register" className="reglinkstyle">
                  Register
                </Link>
              {/*   <Link to="/dashboard/dashboardhome" className="reglinkstyle">
                  Dashboard
                </Link> */}
              </div>

          </form>



          </div>
          </div>
          </div>
          </div>
    </div>
       </div>
         
  )
}

export default Login

