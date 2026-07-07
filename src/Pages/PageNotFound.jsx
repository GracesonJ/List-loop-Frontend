import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaExclamationTriangle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function PageNotFound() {
  const navigate = useNavigate();

  return (
    <Container className="text-center d-flex align-items-center justify-content-center vh-100">
      <Row>
        <Col>
          <FaExclamationTriangle size={80} className="text-warning mb-3" />
          <h1 className="display-4 fw-bold">404</h1>
          <p className="lead">Oops! The page you're looking for doesn't exist.</p>
          <Button variant="primary" onClick={() => navigate('/')}>
            Go to Home
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default PageNotFound;
