import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "../../../assets/cssFiles/Title.css";

const Title = () => {
  return (
    <div>
      <section className="title-section">
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <h1 className="title-heading fw-bold">ABOUT US</h1>

            <div className="breadcrumb-text">
              <span className="breadcrumb-home">HOME</span>
              <span className="breadcrumb-separator"> / </span>
              <span className="breadcrumb-current">ABOUT US</span>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    <div className="divider"></div>
    </div>
  );
};

export default Title;
