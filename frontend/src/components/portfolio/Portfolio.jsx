import React from 'react'
import { Container, Row, Col } from "react-bootstrap";
import PortfolioGallery from './portfolioGallery/PortfolioGallery';

const Portfolio = () => {
  return (
    <div>
          <section className="title-section">
          <Container>
            <Row className="justify-content-center text-center">
              <Col lg={8}>
                <h1 className="title-heading fw-bold">OUR PORTFOLIO</h1>
    
                <div className="breadcrumb-text">
                  <span className="breadcrumb-home">HOME</span>
                  <span className="breadcrumb-separator"> / </span>
                  <span className="breadcrumb-current">PORTFOLIO</span>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
        <div className="divider"></div>
        <PortfolioGallery />
        </div>
  )
}

export default Portfolio