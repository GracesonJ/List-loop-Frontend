import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import ProductCard from '../Components/ProductCard';

function Home() {
    return (
        <>
            {/* Hero Section with Two Columns */}
            <div style={{ backgroundColor: '#f8f9fa', padding: '60px 0' }}>
                <Container>
                    <Row className="align-items-center">
                        {/* Image Section */}
                        <Col md={6} className="mb-4 mb-md-0">
                            <img
                                src="https://www.assureshift.in/sites/default/files/images/blog/apps-to-sell-unnecessary-goods-before-moving.jpg"
                                alt="Marketplace"
                                className="img-fluid rounded shadow"
                                style={{ maxHeight: '400px', objectFit: 'cover', width: '100%' }}
                            />
                        </Col>

                        {/* Call to Action Section */}
                        <Col md={6} className="text-center text-md-start ps-5">
                            <h1 className="display-5 fw-bold mb-2">Welcome to</h1>
                            <h1 className="fw-bolder mb-3 display-3 ">
                                <span style={{ color: '#0d6efd' }}>L</span>ist
                                <span style={{ color: '#0d6efd' }}>L</span>oop
                            </h1>
                            <p className="lead fw-semibold mb-4">
                                Buy and sell second-hand products with ease and trust.
                            </p>
                            <Button variant="primary" size="lg" href="/products">
                                Explore Products
                            </Button>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Featured Products Section */}
            <Container className="py-5">
                <Row className="mb-4">
                    <h3 className="text-center mb-4">Featured Products</h3>

                    <Col md={4} className="mb-3">
                        <ProductCard />
                    </Col>

                    <Col md={4} className="mb-3">
                        <ProductCard />
                    </Col>

                    <Col md={4} className="mb-3">
                        <ProductCard />
                    </Col>
                </Row>

                {/* See More Button */}
                <Row className="text-center">
                    <Col>
                        <Button variant="outline-primary" size="md" href="/products">
                            See More Products →
                        </Button>
                    </Col>
                </Row>
            </Container>
        </>
    );
}

export default Home;
