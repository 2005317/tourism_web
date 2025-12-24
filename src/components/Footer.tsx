import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import '../../src/styles/Footer.css'; // Will create this later

const Footer: React.FC = () => {
  return (
    <footer className="footer-section py-4">
      <Container>
        <Row>
          <Col md={4} className="mb-3 mb-md-0">
            <h5>TravelGuide</h5>
            <p>Explore Like a Local. Travel Without Stress.</p>
          </Col>
          <Col md={4} className="mb-3 mb-md-0">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#explore">Explore Destinations</a></li>
              <li><a href="#food">Food Discovery</a></li>
              <li><a href="#gems">Hidden Gems</a></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Contact Us</h5>
            <p>Email: info@travelguide.com</p>
            <p>Phone: +1 (123) 456-7890</p>
          </Col>
        </Row>
        <Row className="mt-3">
          <Col className="text-center">
            <p className="mb-0">&copy; {new Date().getFullYear()} TravelGuide. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
