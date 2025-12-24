import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import '../../src/styles/SavePersonalize.css'; // Will create this later

const SavePersonalize: React.FC = () => {
  return (
    <div className="save-personalize-section py-5">
      <Container>
        <h2 className="text-center mb-4">Save & Personalize Your Trip</h2>
        <p className="text-center mb-5 lead">Bookmark places, save itineraries, and share your plans with ease.</p>
        <Row className="justify-content-center">
          <Col md={6} lg={4} className="mb-4">
            <Card className="personalize-card text-center">
              <Card.Body>
                <i className="bi bi-bookmark-heart personalize-icon mb-3"></i>
                <Card.Title>Bookmark Favorite Spots</Card.Title>
                <Card.Text>Keep track of places you want to visit and experiences you want to try.</Card.Text>
                <Button variant="outline-primary" size="sm">View Bookmarks</Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={4} className="mb-4">
            <Card className="personalize-card text-center">
              <Card.Body>
                <i className="bi bi-journal-check personalize-icon mb-3"></i>
                <Card.Title>Save & Manage Itineraries</Card.Title>
                <Card.Text>Create custom day-wise plans and access them anytime, anywhere.</Card.Text>
                <Button variant="outline-primary" size="sm">My Itineraries</Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={4} className="mb-4">
            <Card className="personalize-card text-center">
              <Card.Body>
                <i className="bi bi-share personalize-icon mb-3"></i>
                <Card.Title>Share Your Plans</Card.Title>
                <Card.Text>Easily share your exciting travel plans with friends and family.</Card.Text>
                <Button variant="outline-primary" size="sm">Share Plans</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        <Row className="justify-content-center mt-4">
            <Col md={8} className="text-center">
                <p className="lead">Create an optional account to sync your saved items across devices.</p>
                <Button variant="success" size="lg">Sign Up / Log In</Button>
            </Col>
        </Row>
      </Container>
    </div>
  );
};

export default SavePersonalize;
