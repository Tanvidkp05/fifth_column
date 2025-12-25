import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Architecture from "./architecture/Architecture";
import Interior from "./interior/Interior";
import Urban from "./urban/Urban";
import '../../assets/cssFiles/Work.css'

const Works = () => {
  const [activeTab, setActiveTab] = useState("architecture");

  const renderContent = () => {
    switch (activeTab) {
      case "interior":
        return <Interior />;
      case "urban":
        return <Urban />;
      default:
        return <Architecture />;
    }
  };

  return (
    <div>
      <section className="title-section-work">
        <Container>
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              <h1 className="title-heading fw-bold">Our Work</h1>

              <div className="breadcrumb-text">
                <span>HOME</span>
                <span className="breadcrumb-separator"> / </span>
                <span>OUR WORK</span>
                <span className="breadcrumb-separator"> / </span>
                <span className="breadcrumb-current">
                  {activeTab.toUpperCase()}
                </span>
              </div>

              <div className="work-tabs mt-4">
                <button
                  className={`tab-btn ${
                    activeTab === "architecture" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("architecture")}
                >
                  Architecture
                </button>

                <button
                  className={`tab-btn ${
                    activeTab === "interior" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("interior")}
                >
                  Interior
                </button>

                <button
                  className={`tab-btn ${
                    activeTab === "urban" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("urban")}
                >
                  Urban
                </button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* <div className="divider"></div> */}

      {renderContent()}
    </div>
  );
};

export default Works;
