import React from 'react';
import { Container, Row, Col, Form, InputGroup, Button } from 'react-bootstrap';
import ProductCard from '../Components/ProductCard';

function Products() {
  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">All Products</h2>

      <Row className="justify-content-center mb-4">
        <Col md={6} sm={12}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search products..."
              aria-label="Search products"
            />
            <Button variant="primary">
              Search
            </Button>
          </InputGroup>
        </Col>
      </Row>

      <Row>
        <Col md={4} sm={6} className="mb-4">
          <ProductCard />
        </Col>

        <Col md={4} sm={6} className="mb-4">
          <ProductCard />
        </Col>

        <Col md={4} sm={6} className="mb-4">
          <ProductCard />
        </Col>

        <Col md={4} sm={6} className="mb-4">
          <ProductCard />
        </Col>

        <Col md={4} sm={6} className="mb-4">
          <ProductCard />
        </Col>

        <Col md={4} sm={6} className="mb-4">
          <ProductCard />
        </Col>
      </Row>
    </Container>
  );
}

export default Products;