import React, { useEffect } from 'react'
import "../../../assets/cssFiles/DesignSolutions.css"
import about from "../../../assets/about.jpg"
import img1 from "../../../assets/image-1.jpg"
import img2 from "../../../assets/image-3.jpg"
import img3 from "../../../assets/image-4.jpg"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import ScrollHeading from '../info/ScrollHeading'

const DesignSolutions = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // Target all images with .ds-image class
    gsap.utils.toArray(".ds-image").forEach((image) => {
      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: image,
          scrub: true,
          pin: false,
        },
      })

      tl.fromTo(image, 
    { yPercent: -20 },   
    { yPercent: 20, ease: "none" } 
  )
 
    })
  }, [])

  return (
    <section className="info-section bg-custom">
      <div className='container p-0 px-5'>
        <div className='box-content row'>
          <div className='col-lg-6 col-12'>
            <div className="image-container image-one">
    <img src={about} alt="About us" className="ds-image" />
  </div>
          </div>
          <div className='col-lg-6 col-12 section-padding'>
            <div className='info-heading fw-bold'><ScrollHeading text="Innovative design solutions" /></div>
            <p className='description-box mt-15 text-muted fw-medium mt-3'>
              Fifth Column, established in 2014, is a multidisciplinary design studio based in Vadodara. Over a period of time, the studio has grown with a thriving team of young and enthusiastic architects and designers. The distinctiveness of the studio is its focus on a diverse scale of projects ranging from a single piece of furniture to architectural and urban design projects, spanning various cultures, landscapes and climates. Simultaneously the studio is engaged with diverse range of clients including governmental and non-governmental bodies, corporate, builders, private clients as well as furniture and product manufacturers.
            </p>
            <div className="ds-gallery mt-4">
    <div className="ds-gallery-item">
      <img src={img1} alt="Design 1" className="ds-image" />
    </div>
    <div className="ds-gallery-item">
      <img src={img2} alt="Design 2" className="ds-image" />
    </div>
    <div className="ds-gallery-item">
      <img src={img3} alt="Design 3" className="ds-image" />
    </div>
  </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DesignSolutions