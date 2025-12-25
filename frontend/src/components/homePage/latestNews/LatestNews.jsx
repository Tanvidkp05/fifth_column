import React from "react";
import architecture1 from "../../../assets/ourProjects/architecture-1.jpg";
import interior1 from "../../../assets/ourProjects/interiors-1.jpg";
import urban1 from "../../../assets/ourProjects/urban-1.jpg";
import urban3 from "../../../assets/urban-3.jpg";
import "../../../assets/cssFiles/LatestNews.css";

const newsData = [
  {
    img: architecture1,
    title: "Blog Title",
    date: "Jan 7, 2025",
    author: "Admin",
    desc: "Text will be coming soon Text will be coming soon Text will be coming soon",
  },
  {
    img: interior1,
    title: "Blog Title",
    date: "Jan 7, 2025",
    author: "Admin",
    desc: "Text will be coming soon Text will be coming soon Text will be coming soon",
  },
  {
    img: urban1,
    title: "Blog Title",
    date: "Jan 7, 2025",
    author: "Admin",
    desc: "Text will be coming soon Text will be coming soon Text will be coming soon",
  },
  {
    img: urban3,
    title: "Blog Title",
    date: "Jan 7, 2025",
    author: "Admin",
    desc: "Text will be coming soon Text will be coming soon Text will be coming soon",
  },
];

const LatestNews = () => {
  return (
    <section
      className="container my-5 ln-container-top"
    >
      <div className="row">
        <div className="col-12 ln-heading">
          <h2 className="fw-bold fs-1 mb-4">Latest News</h2>
        </div>
      </div>

      <div className="row g-4">
        {newsData.map((item, index) => (
          <div className="col-lg-3 col-md-6 col-sm-12 col-12 ln-container" key={index}>
            <div className="news-card h-100">
              <img src={item.img} alt={item.title} className="img-fluid" />

              <div className="mt-3">
                <h5 className="fw-bold">{item.title}</h5>
                <p className="text-muted small mb-2">
                  {item.date}&nbsp; <em>by {item.author}</em>
                </p>
                <p className="text-secondary">{item.desc}</p>

                <button className="btn btn-outline-dark see-more-btn rounded-5 border-2 fw-semibold fs-sm">
                    View details
            </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestNews;
