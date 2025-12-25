import React from "react";
import ourTeam from "../../../assets/ourTeam.jpg";
import "./OurTeam.css";

const OurTeam = () => {
  return (
    <section className="container container-team my-5">
      <h2 className="fw-bold fs-1 mb-4 team-heading">Our Team</h2>

      <div className="team-image-wrapper container-team">
        <img src={ourTeam} alt="Our Team" className="team-image" />
      </div>
    </section>
  );
};

export default OurTeam;
