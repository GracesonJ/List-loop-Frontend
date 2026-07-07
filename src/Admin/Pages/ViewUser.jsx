import React from 'react';
import { Container, Row, Col, Card, Button, Badge, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import SideBar from '../Components/SideBar';
import ProductCard from '../Components/ProductCard';

function ViewUser() {
    return (
        <div className="d-flex" style={{ minHeight: '100vh' }}>
            {/* Sidebar */}
            <Col xs={12} md={3} lg={2} style={{ backgroundColor: '#1f1f1f' }}>
                <SideBar />
            </Col>

            {/* Main Content */}
            <Col xs={12} md={9} lg={10} className="p-4" style={{ backgroundColor: '#212529', color: '#fff' }}>
                <Container fluid>
                    {/* User Profile Card */}
                    <Row className="justify-content-center">
                        <Col md={8}>
                            <Card className="shadow-sm mb-4" bg="dark" text="light">
                                <Card.Body>
                                    {/* Back Button */}
                                    <div className="mb-4">
                                        <Link to="/admin/users">
                                            <Button variant="secondary" size="sm">
                                                <FaArrowLeft className="me-2" />
                                                Back to Users
                                            </Button>
                                        </Link>
                                    </div>

                                    {/* Profile Header */}
                                    <div className="d-flex align-items-center mb-4">
                                        <Image
                                            src="https://media.istockphoto.com/id/1300512215/photo/headshot-portrait-of-smiling-ethnic-businessman-in-office.jpg?s=612x612&w=0&k=20&c=QjebAlXBgee05B3rcLDAtOaMtmdLjtZ5Yg9IJoiy-VY="
                                            roundedCircle
                                            width="80"
                                            height="80"
                                            className="me-4"
                                        />
                                        <div>
                                            <h5 className="mb-0">John Doe</h5>
                                            <small className="text-muted">john@example.com</small>
                                        </div>
                                    </div>

                                    {/* User Details */}
                                    <Row className="mb-3">
                                        <Col sm={4}><strong>Phone:</strong></Col>
                                        <Col sm={8}>+91 9876543210</Col>
                                    </Row>
                                    <Row className="mb-3">
                                        <Col sm={4}><strong>Location:</strong></Col>
                                        <Col sm={8}>Kochi, Kerala</Col>
                                    </Row>
                                    <Row className="mb-3">
                                        <Col sm={4}><strong>Role:</strong></Col>
                                        <Col sm={8}><Badge bg="secondary">User</Badge></Col>
                                    </Row>
                                    <Row className="mb-3">
                                        <Col sm={4}><strong>Status:</strong></Col>
                                        <Col sm={8}><Badge bg="success">Active</Badge></Col>
                                    </Row>
                                    <Row className="mb-3">
                                        <Col sm={4}><strong>Joined:</strong></Col>
                                        <Col sm={8}>March 10, 2024</Col>
                                    </Row>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    {/* User's Products */}
                    <div className="mt-4">
                        <h5 className="mb-3">Products Listed by John Doe</h5>
                        <Row className="g-4">
                            <ProductCard />
                        </Row>
                    </div>
                </Container>
            </Col>
        </div>
    );
}

export default ViewUser;
