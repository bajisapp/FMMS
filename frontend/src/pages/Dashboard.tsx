import { Outlet } from "react-router-dom";
import Leftsidebarmenu from "../components/Leftsidebarmenu";
import { useState } from "react";

function Dashboard() {

    const [showSidebar, setShowSidebar] = useState(false);
  return (
    <div className="container-fluid">
      <div className="row vh-100">

  
        {/* Mobile menu button */}
        <button
          className="btn btn-dark d-md-none m-2"
          onClick={() => setShowSidebar(true)}
        >
          ☰ Menu
        </button>

        <div
          className={`col-md-3 col-lg-2 p-0 bgsidebar 
          ${showSidebar ? "d-block" : "d-none d-md-block"}`}
        >
          <Leftsidebarmenu closeSidebar={() => setShowSidebar(false)} />
        </div>

        <div className="col-md-9 col-lg-10 p-4 bgcolordashboard">
          <Outlet />
        </div>


      </div>
    </div>
  );
}

export default Dashboard;
