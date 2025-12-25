import React from 'react'
import Navbar from '.././navbar/Navbar'
import Title from './title/Title.jsx'
import Info from './info/Info.jsx'
import DesignSolutions from './designSolutions/DesignSolutions.jsx'
import ColloborativeApproach from './colloborativeApproach/ColloborativeApproach.jsx'
import OurTeam from './ourTeam/OurTeam.jsx'

const About = () => {
  return (
    <div>
        <Navbar />
        <Title />
        <Info />
        <DesignSolutions />
        <ColloborativeApproach />
        <OurTeam />
    </div>
  )
}

export default About