import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import '../../../assets/cssFiles/WorkInfo.css'
import Text from "./Text";
import GalleryLightbox from "./GalleryLightbox";

const ArchInfo = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const project = state?.project;

  if (!project) {
    return (
      <div className="container text-center py-5">
        <h4>No project data found</h4>
        <button
          className="btn btn-dark mt-3"
          onClick={() => navigate("/works")}
        >
          Back to Works
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5 pt-7 px-5 mt-5">
      <h2 className="fw-semibold mb-2 mt-5 pt-5">{project.address1}</h2>
      <h3 className="text-muted mb-4">
        {project.address2}
      </h3>

      <div className="row mb-4 fs-5 pe-3">
        <div className="col-md-4 col-4">
            <p className="bg-custom rounded-5 txt px-3 py-2 fw-medium d-inline-block">
                Architecture
            </p>
        </div>
        <div className="col-md-4 col-4 text-center txt text-muted fw-medium p-2">
          <p>Year: {project.year}</p>
        </div>
        <div className="col-md-4 col-4 text-end txt text-muted fw-medium p-2">
          <p>Status: {project.status}</p>
        </div>
      </div>
      <div className="">
        <img src={project.img} alt="project name" className="proj-img"/>
      </div>
    <div className="row justify-content-center">
        <div className="col-xl-8 col-md-7 text p-relative pt-5 mt-5 pb-2 mb-5">
      <p className="mb-5" style={{ lineHeight: "1.8" }}>
        {project.about}
      </p>
      </div>
      </div>
    {/* <Text content={project.about}/> */}
        {/* {project.about} */}
      <GalleryLightbox images={project.images} />


    </div>
  );
};

export default ArchInfo;
