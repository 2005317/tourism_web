import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import '../../src/styles/TransportGuide.css'; // Will create this later

const transportOptions = [
  { id: 1, name: 'Public Transport (Bus/Train)', description: 'Affordable and extensive network.', icon: '🚌' },
  { id: 2, name: 'Ride-sharing (Uber/Lyft)', description: 'Convenient for door-to-door service.', icon: '🚕' },
  { id: 3, name: 'Walking & Cycling', description: 'Explore scenic routes and stay active.', icon: '🚶‍♀️' },
];

const TransportGuide: React.FC = () => {
  return (
    <div className="transport-guide-section py-5">
      <Container>
        <h2 className="text-center mb-4">Transport Guide</h2>
        <p className="text-center mb-5 lead">Understanding your options to move around the city.</p>
        <Row className="justify-content-center">
          {transportOptions.map((option) => (
            <Col key={option.id} md={6} lg={4} className="mb-4">
              <Card className="transport-card text-center">
                <div className="transport-icon mb-3">{option.icon}</div>
                <Card.Body>
                  <Card.Title>{option.name}</Card.Title>
                  <Card.Text>{option.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        <Row className="mt-5">
            <Col>
                <h3 className="text-center mb-3">Local Transport Tips</h3>
                <ul className="list-unstyled transport-tips-list">
                    <li>Always validate your public transport ticket to avoid fines.</li>
                    <li>Download offline maps for navigation without internet.</li>
                    <li>Be aware of peak hours for public transport and ride-sharing surges.</li>
                    <li>Consider a multi-day pass if using public transport frequently.</li>
                </ul>
            </Col>
        </Row>
      </Container>
    </div>
  );
};

export default TransportGuide;
