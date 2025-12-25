import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import "../../assets/cssFiles/Footer.css";
import { FiArrowUpRight } from 'react-icons/fi'


const Footer = () => {
  return (
    <footer className="bg-black text-white width-small py-1 px-3 min-vw-100">
      <div className="container pt-4">
        
        <div className="d-flex justify-content-between align-items-center border-bottom pb-4 mb-4">
          <h1
            className="fw-bold text-uppercase mb-0 footer-title"
            style={{ letterSpacing: "3px" }}
          >
            Dream. Design. Do.
          </h1>

          <button className="footer-talk-btn text-black footer-btn">
          <span className="btn-text">Let's talk!</span>
          <span className="btn-arrow"><FiArrowUpRight /></span>
          </button>
        </div>

        <div className="row align-items-center mb-5">
          <div className="col-md-6">
            <p className="mb-1 small">Email Address</p>
            <p className="mb-0">
              <a href="mailto:mail@fifthcolumn.in" className="text-white fw-semibold">
                mail@fifthcolumn.in
              </a>
            </p>
          </div>

          <div className="col-md-6 text-md-end mt-3">
            <p className="mb-2 fw-semibold">Socials Links</p>
            <div className="d-flex gap-3 justify-content-md-end">
              <a href='https://www.facebook.com/FifthColumdesign' target="_blank" rel="noopener noreferrer">
                <FaFacebookF className='text-white'/>
              </a>
              <a href='https://www.instagram.com/fifthcolumn_india/#' target="_blank" rel="noopener noreferrer">
                <FaInstagram className='text-white'/>
              </a>
              <a href='https://www.linkedin.com/uas/login?session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fcompany%2F14636574%2Fadmin%2Ffeed%2Fposts%2F' target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn className='text-white'/>
              </a>
            </div>
          </div>
        </div>

        <div className="row align-items-center justify-content-between text-footer">
          <div className="col-md-4 mb-3 mb-md-0">
            <ul className="list-unstyled d-flex gap-4 mb-0">
              {["Home", "About", "Portfolio", "Contact", "Blogs"].map((item) => (
                <li key={item}>
                  <a
                    href={`/${item.toLowerCase()}`}
                    className="text-white text-decoration-none"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-4 small text-center">
            © 2025 5th Column.
          </div>

          <div className="col-md-4 text-md-end small py-2">
            Powered by <br /><a href="https://www.barodaweb.com/" className="text-white">Barodaweb- The E-catalogue Designer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
