import React from 'react'
import "../../../assets/cssFiles/Info.css"
import ScrollHeading from "./ScrollHeading"

const Info = () => {
  return (
    <section className="info-section">
        <div className='container p-0 px-5'>
            <div className='box-content row pb-5'>
                <div className='col-lg-6 col-12 info-heading fw-bold'><ScrollHeading text="We Obesseively Create Learn and Grow Companies as a Team" /></div>
                <div className='col-lg-6 col-12'>
                    <div className='h5 sub-heading pb-5'>The Studio</div>
                    <p className='description-box mt-15 text-muted fw-medium'>
                        Fifth Column, established in 2014, is a multidisciplinary design studio based in Vadodara. Over a period of time, the studio has grown with a thriving team of young and enthusiastic architects and designers. The distinctiveness of the studio is its focus on a diverse scale of projects ranging from a single piece of furniture to architectural and urban design projects, spanning various cultures, landscapes and climates. Simultaneously the studio is engaged with diverse range of clients including governmental and non-governmental bodies, corporate, builders, private clients as well as furniture and product manufacturers.</p>

                </div>
            </div>
        </div>
    </section>
  )
}

export default Info