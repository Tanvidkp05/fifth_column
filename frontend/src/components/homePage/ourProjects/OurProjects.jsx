import React from 'react'
import architecture1 from '../../../assets/ourProjects/architecture-1.jpg'
import architecture2 from '../../../assets/ourProjects/architecture-2.jpg'
import interior1 from '../../../assets/ourProjects/interiors-1.jpg'
import interior2 from '../../../assets/ourProjects/interiors-2.jpg'
import interior3 from '../../../assets/ourProjects/interiors-3.jpg'
import urban1 from '../../../assets/ourProjects/urban-1.jpg'
import urban2 from '../../../assets/ourProjects/urban-2.jpg'
import architecture3 from '../../../assets/ourProjects/architecture-3.jpg'
import "../../../assets/cssFiles/OurProject.css";

const OurProjects = () => {
  const projects = [
    { img: architecture1, name: "project name" },
    { img: architecture2, name: "project name" },
    { img: interior1, name: "project name" },
    { img: interior2, name: "project name" },
    { img: interior3, name: "project name" },
    { img: urban1, name: "project name" },
    { img: urban2, name: "project name" },
    { img: architecture3, name: "project name" },
    { img: architecture1, name: "project name" },
    { img: architecture2, name: "project name" },
    { img: interior1, name: "project name" },
    { img: interior2, name: "project name" }
  ];

  return (
    <section className="container my-5 px-5">
      <div className="row">
        <div className="col-12">
          <h2 className="fw-bold fs-1 my-4 mt-5">Our Projects</h2>
        </div>
      </div>
      <div className="row g-4"> 
        {projects.map((project, index) => (
          <div
            key={index}
            className=" col-sm-6 col-md-4 col-lg-3"
          >
            <div className="project-card position-relative overflow-hidden h-100">
              <img
                src={project.img}
                alt={project.name}
                className="img-fluid shadow-sm w-100 h-100 object-fit-fill"
              />
              <div className="overlay d-flex justify-content-start align-items-end">
                <h5 className="text-white fw-bold px-3 pb-2">
                  {project.name}
                </h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default OurProjects