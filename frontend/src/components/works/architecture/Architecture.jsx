import React from "react";
import { useNavigate } from "react-router-dom";
import "../../../assets/cssFiles/OurProject.css";
import { architectureProjects } from "./ArchitectureProjects";

const Architecture = () => {
  const navigate = useNavigate();

  const handleClick = (project) => {
    navigate("/works/info", {
      state: { project },
    });
  };

  return (
    <section className="container mb-5 px-5">
      <div className="row g-4">
        {architectureProjects.map((project, index) => (
          <div
            key={index}
            className="padding-set col-sm-6 col-md-4 col-lg-3"
            onClick={() => handleClick(project)}
            style={{ cursor: "pointer" }}
          >
            <div className="project-card position-relative overflow-hidden h-100">
              <img
                src={project.img}
                alt={project.name}
                className="img-fluid shadow-sm w-100 h-100 object-fit-cover"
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
  );
};

export default Architecture;
