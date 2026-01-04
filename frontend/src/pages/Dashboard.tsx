import { Outlet } from "react-router-dom";
import Leftsidebarmenu from "../components/Leftsidebarmenu";

function Dashboard() {
  return (
    <div className="container-fluid">
      <div className="row vh-100">

        <div className="col-md-3 col-lg-2 d-none d-md-block p-0 bgsidebar">
          <Leftsidebarmenu />
        </div>

        <div className="col-md-9 col-lg-10 p-4 bgcolordashboard">
          {/* 👈 Dynamic page loads here - 
          is used to render child routes inside a parent layout 
          dynamically without reloading shared components like sidebar or header.*/}
          <Outlet />  
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
