import React from 'react';
import img1 from '../../../assets/project-1.jpg';
import img2 from '../../../assets/project-2.jpg';
import img3 from '../../../assets/project-3.jpg';
import img4 from '../../../assets/project-4.jpg';
import '../../../assets/cssFiles/Portfolio.css';
import { FiArrowUpRight } from 'react-icons/fi'


const projects = [
  { img: img4, name: "Project Name" },
  { img: img2, name: "Project Name" },
  { img: img1, name: "Project Name" },
  { img: img3, name: "Project Name" },
  { img: img4, name: "Project Name" },
  { img: img2, name: "Project Name" },
  { img: img1, name: "Project Name" },
  { img: img3, name: "Project Name" },
  { img: img4, name: "Project Name" },
];

const PortfolioGallery = () => {
  return (
    <section className="container my-5 px-5">
      <div className="masonry-grid">
  {projects.map((project, index) => (
    <div className="masonry-item" key={index}>
      <img src={project.img} alt={project.name} className="portfolio-img" />
      <div className="portfolio-label row">
        <div className='col-6'>{project.name}</div>    
        <div className='col-6 text-end fs-3 d-flex justify-content-end align-items-start'><FiArrowUpRight className='bg-custom p-1 rounded-5 rotate-45'/></div>    
        </div>
    </div>
  ))}
</div>
    </section>
  );
};

export default PortfolioGallery;