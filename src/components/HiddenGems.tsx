import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import '../../src/styles/HiddenGems.css'; // Will create this later

const hiddenGems = [
  { id: 1, name: 'Secret Garden Cafe', description: 'A serene cafe tucked away from the bustling streets.', image: 'https://via.placeholder.com/150/FF0000/FFFFFF?text=GardenCafe' },
  { id: 2, name: 'Local Artisan Market', description: 'Discover unique handmade crafts and local produce.', image: 'https://via.placeholder.com/150/0000FF/FFFFFF?text=Market' },
  { id: 3, name: 'Historic Alleyways Tour', description: 'Uncover the city\'s hidden history with a guided walk.', image: 'https://via.placeholder.com/150/FFFF00/000000?text=Alleyways' },
  { id: 4, name: 'Sunset Kayaking Experience', description: 'Paddle through calm waters as the sun sets over the city.', image: 'https://via.placeholder.com/150/00FF00/000000?text=Kayaking' },
];

const HiddenGems: React.FC = () => {
  return (
    <div className="hidden-gems-section py-5">
      <Container>
        <h2 className="text-center mb-4">Hidden Gems & Local Experiences</h2>
        <p className="text-center mb-5 lead">Curated spots and activities "only locals know."</p>
        <Row className="justify-content-center">
          {hiddenGems.map((gem) => (
            <Col key={gem.id} md={6} lg={3} className="mb-4">
              <Card className="gem-card text-center">
                <Card.Img variant="top" src={gem.image} alt={gem.name} />
                <Card.Body>
                  <Card.Title>{gem.name}</Card.Title>
                  <Card.Text>{gem.description}</Card.Text>
                  {/* Placeholder for "Learn More" button */}
                  <Button variant="outline-success" size="sm">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default HiddenGems;
