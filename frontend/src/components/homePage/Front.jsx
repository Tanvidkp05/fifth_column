import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

const Front = () => {
  const navigate = useNavigate();

  return (
    <div className="container-fluid vh-100 vw-100 d-flex justify-content-center align-items-center">
      <div className="text-center">
        <img
          src={logo}
          alt="5th column"
          className="mb-4"
          style={{ maxWidth: "220px" }}
        />
    <br/>
        <button
          className="btn btn-dark rounded-pill px-4 py-2"
          onClick={() => navigate("/home")}
        >
          Open Website
        </button>
      </div>
    </div>
  );
};

export default Front;
