import React from "react";
import { FaTachometerAlt, FaUsers, FaUser, FaQuestionCircle, FaBars, FaPlusCircle } from "react-icons/fa";
import '../../assets/css/Navbar.css';
import Logo from '../../assets/logo.png';

const menuItems = [
  { label: "Dashboard", icon: <FaTachometerAlt />, link: "/admin/home" },
  { label: "Admin Users", icon: <FaUsers />, link: "/admin/users" },
  { label: "User Management", icon: <FaUser />, link: "#" },
//   { label: "Add Admin", icon: <FaPlusCircle />, link: "#" },
  { label: "Admin Profile", icon: <FaUser />, link: "#" },
  { label: "Inquiries", icon: <FaQuestionCircle />, link: "#" }
];

const Navbar = () => {
  return (
    <div className="sidebar d-flex flex-column">
      <div className="sidebar-logo text-center py-3">
        <img src={Logo} alt="Logo" />
      </div>

      <div className="sidebar-toggle d-md-none text-center mb-3">
        <FaBars size={24} />
      </div>

      <ul className="nav flex-column sidebar-menu">
        {menuItems.map((item, index) => (
          <li key={index} className="nav-item">
            <a href={item.link} className="nav-link">
              {item.icon} {item.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="sidebar-footer mt-auto text-center p-2">
        <small>2025 © Brand Crafters</small>
      </div>
    </div>
  );
};

export default Navbar;
