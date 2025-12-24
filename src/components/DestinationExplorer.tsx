import React from 'react';
import { Container, Row, Col, Card, Form } from 'react-bootstrap';
import '../../src/styles/DestinationExplorer.css'; // Will create this later

const destinations = [
  { id: 1, name: 'Paris', country: 'France', image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=Paris' },
  { id: 2, name: 'Tokyo', country: 'Japan', image: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=Tokyo' },
  { id: 3, name: 'New York', country: 'USA', image: 'https://via.placeholder.com/150/FFFF00/000000?text=NewYork' },
  { id: 4, name: 'Sydney', country: 'Australia', image: 'https://via.placeholder.com/150/00FF00/000000?text=Sydney' },
];

const DestinationExplorer: React.FC = () => {
  return (
    <div className="destination-explorer-section py-5">
      <Container>
        <h2 className="text-center mb-4">Explore Destinations</h2>
        <Row className="mb-4">
          <Col md={6} className="mx-auto">
            <Form.Control type="text" placeholder="Search for a city or country..." className="search-input" />
          </Col>
        </Row>
        <Row>
          {destinations.map((destination) => (
            <Col key={destination.id} md={4} className="mb-4">
              <Card className="destination-card">
                <Card.Img variant="top" src={destination.image} alt={destination.name} />
                <Card.Body>
                  <Card.Title>{destination.name}</Card.Title>
                  <Card.Text>{destination.country}</Card.Text>
                  {/* Placeholder for "View Details" button */}
                  <Button variant="outline-primary" size="sm">View Details</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default DestinationExplorer;
