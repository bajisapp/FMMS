import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge,
  faShoppingCart,
  faEnvelope,
  faCalendar,
  faUtensils,
  faBoxes,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { 
  BiGridAlt, 
  BiFoodMenu, 
  BiPackage,
  BiLogOut
} from "react-icons/bi"; 
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Leftsidebarmenu({ closeSidebar }) {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
    navigate("/");
  };


  return (
    <div className="sidebar p-3">

      {/* ===== LOGO SECTION ===== */}
      <div className="sidebar-logo mb-4 d-flex align-items-center gap-2">
        <img
          src="/login-logo.png"
          alt="Logo"
          style={{ height:'60px' }}
        />
        
      </div>

      {/* ===== MENU ===== */}
   <ul className="nav flex-column sidebar-menu">

  <li className="nav-item">
      <NavLink to="/dashboard/dashboardhome" className="nav-link"
        onClick={closeSidebar}>
      <BiGridAlt size={20} className="icon-text" /> <span>Dashboard</span>
    </NavLink>
  </li>

  <li className="nav-item">
       <NavLink to="/dashboard/categories" className="nav-link"        onClick={closeSidebar}>
         <BiFoodMenu size={20} className="icon-text" /> <span>Categories</span>
      </NavLink>
  </li>

  <li className="nav-item">

        <NavLink to="/dashboard/menuitems"   className="nav-link"        onClick={closeSidebar}>
       <BiPackage size={20} className="icon-text" /> <span>Menu Items</span>
       </NavLink>
   
  </li>
<li className="nav-item">
      <button onClick={handleLogout} className="nav-link btn btn-link text-start">
            <BiLogOut size={20} className="icon-text" /> <span>Logout</span>
          </button>
  </li>
</ul>

    </div>
  );
}

export default Leftsidebarmenu;
