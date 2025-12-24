import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import '../../src/styles/UserReviews.css'; // Will create this later

const userReviews = [
  { id: 1, user: 'Traveler_Jane', tip: 'Always carry a portable charger, especially for long exploration days!', destination: 'Tokyo' },
  { id: 2, user: 'Adventure_Mike', tip: 'Try the local street food! It’s often the best and most authentic experience.', destination: 'Paris' },
  { id: 3, user: 'Culture_Seeker', tip: 'Visit museums during off-peak hours to enjoy them without crowds.', destination: 'New York' },
];

const UserReviews: React.FC = () => {
  return (
    <div className="user-reviews-section py-5">
      <Container>
        <h2 className="text-center mb-4">User Reviews & Tips</h2>
        <p className="text-center mb-5 lead">Short travel tips from real users: "What I wish I knew before visiting."</p>
        <Row className="justify-content-center">
          {userReviews.map((review) => (
            <Col key={review.id} md={6} lg={4} className="mb-4">
              <Card className="review-card">
                <Card.Body>
                  <blockquote className="blockquote mb-0">
                    <p>"{review.tip}"</p>
                    <footer className="blockquote-footer">
                      {review.user} <cite title="Source Title">in {review.destination}</cite>
                    </footer>
                  </blockquote>
                  {/* Placeholder for Like/Save functionality */}
                  <div className="d-flex justify-content-end mt-3">
                    <Button variant="outline-primary" size="sm" className="me-2">Like</Button>
                    <Button variant="outline-secondary" size="sm">Save</Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default UserReviews;
