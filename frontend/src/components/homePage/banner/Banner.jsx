import React from "react";
import { Carousel } from "react-bootstrap";
import project1 from "../../../assets/project-1.jpg";
import project2 from "../../../assets/project-2.jpg";
import project3 from "../../../assets/project-3.jpg";

import "../../../assets/cssFiles/Banner.css";

export const Banner = () => {
  const slides = [
    { src: project1, alt: "Project 1", title: "Commercial Hub" },
    { src: project2, alt: "Project 2", title: "Public zoo & cities center" },
    { src: project3, alt: "Project 3", title: "Schott glass" },
  ];

  return (
    <div className=" p-0 banner">
      <Carousel fade indicators controls interval={4000}>
        {slides.map((slide, index) => (
          <Carousel.Item key={index}>
            <img className="banner-image" src={slide.src} alt={slide.alt} />
            <div className="banner-overlay"></div>

            <Carousel.Caption className="custom-caption">
              <h1 className="banner-title">{slide.title}</h1>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};