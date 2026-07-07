import React, { useState } from 'react';
import { Container, Row, Col, Button, Card, Modal, Form } from 'react-bootstrap';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function ViewProduct() {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate(); // 👈 navigation hook

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent to seller!');
    setShowModal(false);
  };

  return (
    <Container className="py-5">
      <Row>
        {/* Product Image */}
        <Col md={6} className="mb-4">
          <Card className="h-100 shadow-sm">
            <Card.Img
              variant="top"
              src="https://apollo.olx.in/v1/files/p02mshcmvh0t2-IN/image"
              style={{
                height: '100%',
                objectFit: 'cover',
                borderRadius: '0.375rem',
              }}
            />
          </Card>
        </Col>

        {/* Product Details */}
        <Col md={6}>
          {/* 🔙 Back Button */}
          <div className='d-flex justify-content-end'>
            <Button variant="outline-dark" className="mb-3" onClick={() => navigate('/products')}>
              <FaArrowLeft className="me-2" />
              Back to Products
            </Button>
          </div>

          <h2 className="fw-bold mb-3">Second-hand Bicycle</h2>
          <h4 className="text-success mb-3">₹3,500</h4>

          <p className="text-muted small">
            <strong>Posted:</strong> Aug 2, 2025 <br />
            <strong>Location:</strong> Kochi, Kerala
          </p>

          <p>
            A well-maintained bicycle with minimal wear. Ideal for daily commuting or casual rides.
            21-speed Shimano gear system, dual-disc brakes, and lightweight alloy frame.
          </p>

          {/* Optional Seller Info */}
          <hr />
          <p className="mb-1"><strong>Seller:</strong> John Doe</p>
          <p className="mb-1"><strong>Phone:</strong> +91 9876543210</p>

          {/* Call-to-Action */}
          <div className="d-flex gap-3 mt-4">
            <Button variant="outline-secondary" size="lg" onClick={() => setShowModal(true)}>
              Contact Seller
            </Button>
          </div>
        </Col>
      </Row>

      {/* Contact Seller Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Contact Seller</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Your Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Your Email</Form.Label>
              <Form.Control type="email" placeholder="Enter your email" required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Enter your message" required />
            </Form.Group>
            <Button type="submit" variant="primary">
              Send Message
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default ViewProduct;
