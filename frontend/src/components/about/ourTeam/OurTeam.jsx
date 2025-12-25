import React from "react";
import teamImg1 from "../../../assets/teamMember-1.jpg";
import teamImg2 from "../../../assets/teamMember-2.jpg";
import ourTeam from "../../../assets/ourTeam.jpg"
import "../../../assets/cssFiles/OurTeam.css";
import ScrollHeading from "../info/ScrollHeading";

const teamMembers = [
  {
    img: teamImg1,
    name: "ABHAY PANCHASARA",
    role: "Founder",
    position: "Principal Architect",
    about: ["Abhay is a practising architect and founder at Fifth Column. He holds a Bachelor's degree from the School of Architecture, CEPT University, Ahmedabad and a Masterclass certification from the Dessau Institute of Architecture (DIA), Bauhaus, Germany. Abhay's keen interest in travelling and the knowledge and hands-on processes of making led him to pursue Architecture as a profession.", "In 2009, he was awarded the Ermanno Piano Scholarship for interning at the Renzo Piano Building Workshop (RPBW) in Paris. His time at the RPBW played a pivotal role in shaping his approach to design and developing an acute sense of architectural detailing. In 2010, he was awarded the Kshitij Jain Jurys Award by CEPT University for his academic design project of an 'Ecohotel'.", "With an experience of over a decade in the field, Abhay has worked on a diverse scale of projects spanning multiple geographical, climatic, socio-economic and cultural contexts. He has also led studio-based courses and design workshops as a Visting Faculty at the School of Environmental Design and Architecture (SEDA), Navrachana University from 2013-2017."]
  },
  {
    img: teamImg2,
    name: "ASHNA PATEL",
    role: "Co-Founder",
    position: "Principal Architect",
    about: ["Ashna is a practising architect, academic and co-founder at Fifth Column. She holds a Bachelor's degree from the School of Architecture, CEPT University, Ahmedabad and an MA in International Architectural Regeneration and Development from Oxford Brookes University, UK. In 2016, Ashna was awarded the Santander Student Project Grant for curating an exhibition of regeneration proposals from her Postgraduate program at the World Heritage City of Évora, Portugal. In 2018, she was awarded the Sahapedia-UNESCO Fellowship for research in Intangible Cultural Heritage. Along with practice, she has a keen interest in academic research, particularly, tourism-led urban regeneration in historic cities and interpretation of traditional architecture for contemporary design.", "Ashna is currently pursuing her PhD in Architecture at CEPT University. She is also involved in managing the CEPT Conservation Site Schools Program at the Center for Heritage Conservation (CHC), CEPT Research and Development Foundation (CRDF). She has taught in the Masters in Conservation and Regeneration (MCR) program, Faculty of Architecture at CEPT University, Ahmedabad and the School of Environmental Design and Architecture (SEDA) at Navrachana University, Vadodara." ]
  }
];

const OurTeam = () => {
  return (
    <section className="our-team-section bg-custom">

        <div className="px-5 container info-heading fw-bold my-5">
          <ScrollHeading text="Our Team"/>
        </div>

      {/* MEMBER 1 */}
      <div className="team-member container">
        <div className="team-header">
          <span>{teamMembers[0].role} • {teamMembers[0].position}</span>
          <h2>{teamMembers[0].name}</h2>
          <div className="divider"></div>
        </div>

        <div className="team-body">
          <div className="team-image d-flex justify-content-center align-items-top">
            <img src={teamMembers[0].img} alt={teamMembers[0].name} />
          </div>

          <div className="team-text">
            <p>{teamMembers[0].about[0]}</p>
            <p>{teamMembers[0].about[1]}</p>
            <p>{teamMembers[0].about[2]}</p>
          </div>
        </div>
      </div>
        <div className="divider-2 container"></div>
      {/* MEMBER 2 */}
      <div className="team-member container">
        <div className="team-header">
          <span>{teamMembers[1].role} • {teamMembers[1].position}</span>
          <h2>{teamMembers[1].name}</h2>
          <div className="divider"></div>
        </div>

        <div className="team-body-2">
          {/* <div className="team-image">
            <img src={teamMembers[1].img} alt={teamMembers[1].name} />
          </div> */}

          <div className="team-text">
            <p>{teamMembers[1].about[0]}</p>
            <p>{teamMembers[1].about[1]}</p>
            {/* <p>{teamMembers[1].about[2]}</p> */}
          </div>

          <div className="team-image d-flex justify-content-center align-items-top">
            <img src={teamMembers[1].img} alt={teamMembers[1].name} />
          </div>
        </div>
      </div>
      <div className="team-member container team-image-wrapper">
              <img src={ourTeam} alt="Our Team" className="team-image" />
        </div>

    </section>
  );
};

export default OurTeam;
