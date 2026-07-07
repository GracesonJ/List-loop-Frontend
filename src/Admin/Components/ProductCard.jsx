import React from 'react';
import { Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function ProductCard() {
    return (
        <Row className="g-4">
            {/* Product 1 */}
            <Col xs={12} sm={6} md={4}>
                <Card
                    className="h-100 border-0 shadow-sm"
                    bg="dark"
                    text="light"
                    style={{
                        transition: 'transform 0.3s ease',
                        borderRadius: '1rem',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                >
                    <Card.Img
                        variant="top"
                        src="https://apollo.olx.in/v1/files/p02mshcmvh0t2-IN/image"
                        style={{ height: '200px', objectFit: 'cover', borderTopLeftRadius: '1rem', borderTopRightRadius: '1rem' }}
                    />
                    <Card.Body>
                        <Card.Title className="mb-1">Used Bicycle</Card.Title>
                        <Card.Text className="mb-1 text-success">₹3,500</Card.Text>
                        <Card.Text style={{ fontSize: '0.9rem' }}>Vehicles • Kochi, Kerala</Card.Text>
                        <div className="d-flex justify-content-between align-items-center mt-3">
                            <Badge bg="warning">Pending</Badge>
                            <div className="d-flex gap-2">
                                <Link to="/admin/viewproduct">
                                    <Button size="sm" variant="outline-info">View</Button>
                                </Link>

                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </Col>

            {/* Product 2 */}
            <Col xs={12} sm={6} md={4}>
                <Card
                    className="h-100 border-0 shadow-sm"
                    bg="dark"
                    text="light"
                    style={{
                        transition: 'transform 0.3s ease',
                        borderRadius: '1rem',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                >
                    <Card.Img
                        variant="top"
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbsnkalcGaW_yCEpJNDoahkkWVwkAno6hFVA&s"
                        style={{ height: '200px', objectFit: 'cover', borderTopLeftRadius: '1rem', borderTopRightRadius: '1rem' }}
                    />
                    <Card.Body>
                        <Card.Title className="mb-1">Used Car</Card.Title>
                        <Card.Text className="mb-1 text-success">₹7,500</Card.Text>
                        <Card.Text style={{ fontSize: '0.9rem' }}>Furniture • Kochi, Kerala</Card.Text>
                        <div className="d-flex justify-content-between align-items-center mt-3">
                            <Badge bg="success">Approved</Badge>
                            <div className="d-flex gap-2">
                                <Link to="/admin/viewproduct">
                                    <Button size="sm" variant="outline-info">View</Button>
                                </Link>

                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    );
}

export default ProductCard;
