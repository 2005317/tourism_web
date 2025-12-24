import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // Import Link
import '../../src/styles/NavigationBar.css'; // Will create this later

const NavigationBar: React.FC = () => {
  return (
    <Navbar expand="lg" className="bg-body-tertiary custom-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-brand-custom">TravelGuide</Navbar.Brand> {/* Use Link */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link> {/* Use Link */}
            {/* <Nav.Link as={Link} to="/plan-trip">Plan My Trip</Nav.Link> */}
            <Nav.Link as={Link} to="/destinations">Explore Destinations</Nav.Link> {/* Use Link */}
            <Nav.Link as={Link} to="/food">Food Discovery</Nav.Link> {/* Use Link */}
            <Nav.Link as={Link} to="/transport">Transport Guide</Nav.Link> {/* Use Link */}
            <Nav.Link as={Link} to="/gems">Hidden Gems</Nav.Link> {/* Use Link */}
            <Nav.Link as={Link} to="/reviews">Reviews</Nav.Link> {/* Use Link */}
            <Nav.Link as={Link} to="/save-personalize">Save & Personalize</Nav.Link> {/* Use Link */}
          </Nav>
          <Button variant="primary">Sign Up / Log In</Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
