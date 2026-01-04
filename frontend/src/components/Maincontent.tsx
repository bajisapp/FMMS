import React from "react";
import Leftsidebarmenu from "./Leftsidebarmenu";

function Maincontent() {
  return (
    <>
      {/* MOBILE MENU BUTTON */}
      <button
        className="btn btn-dark d-md-none mb-3"
        data-bs-toggle="offcanvas"
        data-bs-target="#mobileSidebar"
      >
        ☰ Menu
      </button>

      {/* MOBILE OFFCANVAS */}
      <div
        className="offcanvas offcanvas-start d-md-none"
        tabIndex="-1"
        id="mobileSidebar"
      >
        <div className="offcanvas-header">
          <h5>Menu</h5>
          <button className="btn-close" data-bs-dismiss="offcanvas"></button>
        </div>
        <div className="offcanvas-body p-0">
          <Leftsidebarmenu />
        </div>
      </div>
    <div>
      {/* MAIN CONTENT */}
      <h2>Main Content</h2>
      </div>
    </>
  );
}

export default Maincontent;
