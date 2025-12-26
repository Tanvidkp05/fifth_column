import React from "react";
import '../../assets/css/SignIn.css'
import Logo from '../../assets/logo.png'

const SignIn = () => {
  return (
    <div className="container-fluid min-vh-100">
      <div className="row min-vh-100">
        
        <div
          className="col-md-6 d-none d-md-flex align-items-center justify-content-center bg-custom"
        >
          <div className="text-center text-white">
            {/* <h2 className="fw-bold">FIFTH</h2>
            <h2 className="fw-bold">COLUMN</h2> */}
            <img src={Logo} alt="" />
          </div>
        </div>

        <div className="col-md-6 d-flex align-items-center justify-content-center bg-white">
          <div
            className="card shadow p-4 login-box"
          >
            <h4 className="text-center mb-4 fw-bold">
              LOGIN
            </h4>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
              />
            </div>

            <div className="text-end mb-3">
              <a href="#" className="text-decoration-none">
                Forgot Password?
              </a>
            </div>

            <button className="btn btn-login w-100 fw-semibold">
              Login
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SignIn;
