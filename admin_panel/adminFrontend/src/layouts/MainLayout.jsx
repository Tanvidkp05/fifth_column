import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/adminNavbar/Navbar";

const MainLayout = ({ children }) => {
  const location = useLocation();

  const isHome = location.pathname === "/";

  return (
    <div className="app-container">
      {!isHome && <Navbar />}

      <div className={isHome ? "" : "content flex-grow-1 p-4"}>
        {children}
      </div>
    </div>
  );
};

export default MainLayout;
