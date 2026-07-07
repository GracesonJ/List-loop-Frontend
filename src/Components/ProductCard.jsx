import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function ProductCard() {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src="https://apollo.olx.in/v1/files/p02mshcmvh0t2-IN/image"
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body>
        <Card.Title>Second-hand Bicycle</Card.Title>
        <Card.Text>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Card.Text>

        <div className="d-flex justify-content-end mt-3">
          <Link to={"/viewproduct"}><Button variant="outline-secondary" size="sm">View Product</Button></Link>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
