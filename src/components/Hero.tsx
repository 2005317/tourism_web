import React from 'react';
import { Container, Button } from 'react-bootstrap';
import '../../src/styles/Hero.css'; // Will create this later

const Hero: React.FC = () => {
  return (
    <div className="hero-section text-center d-flex align-items-center justify-content-center">
      <Container>
        <h1 className="display-4 text-white">Explore Like a Local. Travel Without Stress.</h1>
        <p className="lead text-white-50 my-4">
          Your smart local companion, simplifying decisions and saving time for effortless trip planning.
        </p>
        <div className="mt-4">
          <Button variant="primary" size="lg" className="me-3">
            Plan My Trip
          </Button>
          <Button variant="outline-light" size="lg">
            Explore Destinations
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default Hero;
