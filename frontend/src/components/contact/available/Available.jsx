import React from 'react'
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa"
import '../../../assets/cssFiles/Available.css'

const Available = () => {
  return (
    <section className="container my-5">
      <div className="divider avl-margin"></div>
      <div className="row py-3">
        <div className="col-12">
          <div className="d-flex justify-content-center align-items-center flex-wrap">
            <div className="available-text fw-medium fs-5 mx-5">
              Available for work
            </div>
            <div className="d-flex gap-3 social-icons mx-5">
              <a href='https://www.facebook.com/FifthColumdesign' target="_blank" rel="noopener noreferrer">
                <FaFacebookF className='bg-custom p-1 rounded-3'/>
              </a>
              <a href='https://www.instagram.com/fifthcolumn_india/#' target="_blank" rel="noopener noreferrer">
                <FaInstagram className='bg-custom p-1 rounded-3'/>
              </a>
              <a href='https://www.linkedin.com/uas/login?session_redirect=https%3A%2F%2Fwww.linkedin.com%2Fcompany%2F14636574%2Fadmin%2Ffeed%2Fposts%2F' target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn className='bg-custom p-1 rounded-3'/>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="divider"></div>
    </section>
  )
}

export default Available