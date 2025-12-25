import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom"; // Import useLocation and Link
import "../.././assets/cssFiles/Navbar.css";
import CompanyLogo from "../../assets/logo.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation(); 
  const isHomePage = location.pathname === "/home"; 

  useEffect(() => {
    if (isHomePage) {
      const handleScroll = () => {
        setScrolled(window.scrollY > 50);
      };

      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setScrolled(true);
    }
  }, [isHomePage]); 

  const getNavbarClass = () => {
    if (!isHomePage) {
      return "navbar-scrolled";
    }
    
    return scrolled ? "navbar-scrolled" : "navbar-transparent";
  };

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top ${getNavbarClass()}`}
    >
      <div className="container p-0 px-5">
        <Link className="navbar-brand" to="/">
          <img
            src={CompanyLogo}
            alt="Company Logo"
            className="logo-image"
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            {["Home", "About", "Works", "Portfolio", "Contact"].map(item => {
              const path = item === "Home" ? "/" : `/${item.toLowerCase()}`;
              return (
                <li className="nav-item" key={item}>
                  <Link className="nav-link" to={path}>
                    {item}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;