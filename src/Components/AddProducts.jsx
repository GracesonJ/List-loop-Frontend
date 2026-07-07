import React, { useState } from 'react';
import { Button, Modal, Form, Container, Row, Col } from 'react-bootstrap';

function AddProducts() {
  const [show, setShow] = useState(false);

  // Modal handlers
  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  return (
    <Container className="text-center">
      {/* Button to open modal */}
      <Button variant="primary" size="sm" onClick={handleShow}>
        + Add New Product
      </Button>

      {/* Modal */}
      <Modal show={show} onHide={handleClose} centered size="lg" scrollable>
        <Modal.Header closeButton>
          <Modal.Title>Add Product</Modal.Title>
        </Modal.Header>

        <Modal.Body style={{ maxHeight: '75vh', overflowY: 'auto' }}>
          <Form>
            {/* Product Name */}
            <Form.Group className="mb-3" controlId="productName">
              <Form.Label>Product Title</Form.Label>
              <Form.Control type="text" placeholder="Enter product title" />
            </Form.Group>

            {/* Description */}
            <Form.Group className="mb-3" controlId="productDescription">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Enter description" />
            </Form.Group>

            {/* Price and Location in one row */}
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="productPrice">
                  <Form.Label>Price (₹)</Form.Label>
                  <Form.Control type="number" placeholder="Enter price" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="productLocation">
                  <Form.Label>Location</Form.Label>
                  <Form.Control type="text" placeholder="Enter city and state" />
                </Form.Group>
              </Col>
            </Row>

            {/* Category */}
            <Form.Group className="mb-3" controlId="productCategory">
              <Form.Label>Category</Form.Label>
              <Form.Select>
                <option>Select Category</option>
                <option>Electronics</option>
                <option>Furniture</option>
                <option>Books</option>
                <option>Clothing</option>
                <option>Others</option>
              </Form.Select>
            </Form.Group>

            {/* Image Upload */}
            <Form.Group className="mb-3" controlId="productImage">
              <Form.Label>Product Image</Form.Label>
              <Form.Control type="file" disabled /> {/* Design only */}
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" disabled>
            Add Product
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default AddProducts;
