import React from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import '../../src/styles/FoodDiscovery.css'; // Will create this later

const foodOptions = [
  { id: 1, name: 'Local Street Tacos', type: 'Street Food', price: '$', vegetarian: false, image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=Tacos' },
  { id: 2, name: 'Cozy Corner Cafe', type: 'Cafés', price: '$$', vegetarian: true, image: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=Cafe' },
  { id: 3, name: 'Authentic Italian Bistro', type: 'Local Restaurants', price: '$$$', vegetarian: false, image: 'https://via.placeholder.com/150/FFFF00/000000?text=Italian' },
  { id: 4, name: 'Vegan Burger Joint', type: 'Local Restaurants', price: '$$', vegetarian: true, image: 'https://via.placeholder.com/150/00FF00/000000?text=Vegan' },
];

const FoodDiscovery: React.FC = () => {
  return (
    <div className="food-discovery-section py-5">
      <Container>
        <h2 className="text-center mb-4">Food Discovery</h2>
        <Row className="mb-4 justify-content-center">
          <Col md={8}>
            <Form className="d-flex justify-content-center flex-wrap">
              <Form.Group controlId="foodType" className="me-2 mb-2">
                <Form.Select>
                  <option>All Types</option>
                  <option>Street Food</option>
                  <option>Cafés</option>
                  <option>Local Restaurants</option>
                </Form.Select>
              </Form.Group>
              <Form.Group controlId="priceRange" className="me-2 mb-2">
                <Form.Select>
                  <option>All Prices</option>
                  <option>$</option>
                  <option>$$</option>
                  <option>$$$</option>
                </Form.Select>
              </Form.Group>
              <Form.Group controlId="dietary" className="me-2 mb-2">
                <Form.Check type="checkbox" label="Vegetarian" />
              </Form.Group>
              <Button variant="primary" className="mb-2">Filter</Button>
            </Form>
          </Col>
        </Row>
        <Row>
          {foodOptions.map((food) => (
            <Col key={food.id} md={6} lg={3} className="mb-4">
              <Card className="food-card">
                <Card.Img variant="top" src={food.image} alt={food.name} />
                <Card.Body>
                  <Card.Title>{food.name} <span className="float-end text-muted">{food.price}</span></Card.Title>
                  <Card.Text>
                    {food.type} {food.vegetarian && <span className="badge bg-success">Veg</span>}
                  </Card.Text>
                  {/* Placeholder for "View Details" button */}
                  <Button variant="outline-info" size="sm">Details</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default FoodDiscovery;
