import React from "react";
import { servicesData } from "./servicesData";
import "../.././assets/cssFiles/Cards.css";

const ServicesSection = () => {
  return (
    <section className="container my-7 px-5" >
      <div className="row">
        {servicesData.map((service, index) => (
          <div className="col-lg-4 mb-5 card-container" key={index}>
            
            <h3 className="fw-bold text-uppercase mb-4">
              {service.title}
            </h3>

            {service.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={service.title}
                className="img-fluid mb-3"
              />
            ))}

            <p className="text-muted fs-5 lead fw-normal">
              {service.description}
            </p>

            <ul className="ps-3">
              {service.points.map((point, i) => (
                <li key={i} className="fw-medium fs-5">
                  {point}
                </li>
              ))}
            </ul>
            <button className="btn btn-outline-dark see-more-btn rounded-5 border-2 fw-semibold fs-sm">
            See More Projects
            </button>

          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
