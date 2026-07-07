import React from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import ProductCard from '../Components/ProductCard';
import AddProducts from './AddProducts';

function UserProductsList() {
    return (
        <>
            <Card className="shadow-sm mb-4">
                <Card.Body>
                    {/* Heading and Add Product Button */}
                    <Row className="mb-4 d-flex justify-content-between align-items-center">
                        <Col xs="auto">
                            <h5 className="mb-0">My Listings</h5>
                        </Col>
                        <Col xs="auto">
                            <AddProducts />
                        </Col>
                    </Row>


                    {/* Product Cards */}
                    <Row>
                        <Col xs={12} sm={6} className="mb-4">
                            <ProductCard />
                        </Col>
                        <Col xs={12} sm={6} className="mb-4">
                            <ProductCard />
                        </Col>
                    </Row>

                    {/* View All Button */}
                    <div className="text-center">
                        <Button variant="outline-primary" size="sm" href="/products">
                            View All My Products
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </>
    );
}

export default UserProductsList;
