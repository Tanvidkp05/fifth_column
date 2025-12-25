import React from 'react'
import { Container, Row, Col } from "react-bootstrap";

const ContactTitle = () => {
  const handleScrollToJoin = () => {
    const section = document.getElementById("join-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div>
          <section className="title-section">
          <Container>
            <Row className="justify-content-center text-center">
              <Col lg={8}>
                <h1 className="title-heading fw-bold">CONTACT US</h1>
    
                <div className="breadcrumb-text">
                  <span className="breadcrumb-home">HOME</span>
                  <span className="breadcrumb-separator"> / </span>
                  <span className="breadcrumb-current">CONTACT US</span>
                </div>
                <div className="work-tabs mt-4">
                <button
                  className='tab-btn'
                >
                  Make Inquiry ?
                </button>

                <button
                  className='tab-btn'
                  onClick={handleScrollToJoin}
                >
                  Join 5th Column
                </button>
              </div>
              </Col>
            </Row>
          </Container>
        </section>
        <div className="divider"></div>
        </div>
  )
}

export default ContactTitle