import React from 'react'
import ContactTitle from '../contactTitle/ContactTitle'
import ContactForm from './ContactForm'
import JoinForm from '../joinForm/JoinForm'
import Available from '../available/Available'
import Location from '../location/Location'
import { ToastContainer } from "react-toastify";


const Contact = () => {
  return (
    <div>
        <ContactTitle />
        <ContactForm />
        <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
        <JoinForm />
        <Available />
        <Location />
    </div>
  )
}

export default Contact