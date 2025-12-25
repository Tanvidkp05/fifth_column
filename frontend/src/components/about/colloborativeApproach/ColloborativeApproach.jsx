import React from 'react'
import "../../../assets/cssFiles/ColloborativeApproach.css"
import ScrollHeading from '../info/ScrollHeading'

const ColloborativeApproach = () => {
  return (
    <section className='container p-0 px-5 my-5'>
        <div className='ca-title fw-semibold text-center mb-1'>
            <ScrollHeading text="Collaborative Approach"/>
        </div>
        <div className='ca-description description-box text-center text-muted fw-medium mb-5 fw-semibold'>
            The studio's philosophy firmly believes and highly advocates teamwork and collaboration with experts in various fields. At the same time, the team at Fifth Column is blessed to have the mentorship of seniors, colleagues, and the design fraternity, which continuously makes everyone at the studio learners and listeners.
        </div>
    </section>
  )
}

export default ColloborativeApproach