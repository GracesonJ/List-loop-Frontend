import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';

function ViewProductsDetails() {
  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h3 className="fw-bold">Product Details</h3>
        </Col>
        <Col className="text-end">
          <Button variant="secondary" size="sm" href="/admin/manageproducts">
            Back to List
          </Button>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Row className="g-2">
          {/* Left: Product Image */}
          <Col md={5}>
            <Card.Img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbsnkalcGaW_yCEpJNDoahkkWVwkAno6hFVA&s"
              alt="Product"
              style={{ height: '100%', objectFit: 'cover', borderRadius: '0.375rem 0 0 0.375rem' }}
            />
          </Col>

          {/* Right: Product Info */}
          <Col md={7}>
            <Card.Body>
              <h4 className="fw-bold">Used car</h4>
              <h5 className="text-success mb-3">₹3,500</h5>

              <p className="mb-2">
                <strong>Category:</strong> Vehicles
              </p>
              <p className="mb-2">
                <strong>Location:</strong> Kochi, Kerala
              </p>
              <p className="mb-2">
                <strong>Posted By:</strong> john@example.com
              </p>
              <p className="mb-2">
                <strong>Status:</strong> <Badge bg="warning">Pending</Badge>
              </p>

              <p className="mt-3">
                <strong>Description:</strong> <br />
                A well-maintained bicycle with minimal wear. 21-speed Shimano gear system, dual-disc brakes,
                and lightweight alloy frame — perfect for daily commuting.
              </p>

              {/* Admin Actions */}
              <div className="d-flex gap-3 mt-4">
                <Button variant="success">Approve</Button>
                <Button variant="danger">Reject</Button>
              </div>
            </Card.Body>
          </Col>
        </Row>
      </Card>
    </Container>
  );
}

export default ViewProductsDetails;
