import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaTwitter, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';

function Footer() {
  return (
    <footer style={{ backgroundColor: '#f8f9fa', padding: '50px 0 20px 0' }}>
      <Container>
        <Row className="gy-4 text-center text-md-start">

          {/* Brand + Description */}
          <Col md={3}>
            <h4 className="fw-bold mb-2">
              <span style={{ color: '#0d6efd' }}>L</span>ist
              <span style={{ color: '#0d6efd' }}>L</span>oop
            </h4>
            <p style={{ fontSize: '14px' }}>
              Buy and sell second-hand products with ease and trust.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={3}>
            <h5 className="fw-semibold mb-3">Quick Links</h5>
            <ul className="list-unstyled" style={{ fontSize: '14px' }}>
              <li><a href="/" className="text-decoration-none text-dark">Home</a></li>
              <li><a href="/products" className="text-decoration-none text-dark">Products</a></li>
              <li><a href="/contact" className="text-decoration-none text-dark">Contact</a></li>
              <li><a href="/login" className="text-decoration-none text-dark">Login</a></li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col md={3}>
            <h5 className="fw-semibold mb-3">Contact</h5>
            <p className="mb-1" style={{ fontSize: '14px' }}>
              <FaEnvelope className="me-2" /> support@listloop.com
            </p>
            <p style={{ fontSize: '14px' }}>
              <FaPhoneAlt className="me-2" /> +91 98765 43210
            </p>
          </Col>

          {/* Newsletter & Social */}
          <Col md={3}>
            <h5 className="fw-semibold mb-3">Stay Updated</h5>
            <Form className="d-flex flex-column flex-sm-row gap-2 mb-3">
              <Form.Control type="email" placeholder="Email address" size="sm" />
              <Button variant="primary" size="sm">Subscribe</Button>
            </Form>
            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <a href="#" className="text-dark fs-5"><FaFacebookF /></a>
              <a href="#" className="text-dark fs-5"><FaInstagram /></a>
              <a href="#" className="text-dark fs-5"><FaTwitter /></a>
            </div>
          </Col>
        </Row>

        <hr />

        <Row className="text-center mt-3">
          <Col>
            <small style={{ fontSize: '13px' }}>
              © {new Date().getFullYear()} ListLoop. All rights reserved.
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
