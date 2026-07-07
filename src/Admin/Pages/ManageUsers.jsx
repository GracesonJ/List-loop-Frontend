import React from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, Image } from 'react-bootstrap';
import SideBar from '../Components/SideBar';
import { Link } from 'react-router-dom';

function ManageUsers() {
    return (
        <Container fluid className="p-0">
            <Row className="g-0">
                {/* Sidebar */}
                <Col xs={12} md={3} lg={2} style={{ backgroundColor: '#1f1f1f' }}>
                    <SideBar />
                </Col>

                {/* Main Content */}
                <Col xs={12} md={9} lg={10} className="p-4" style={{ backgroundColor: '#212529', color: '#fff' }}>
                    <h3 className="mb-4">Manage Users</h3>

                    {/* Search */}
                    <Row className="mb-4">
                        <Col md={6}>
                            <Form.Control
                                type="text"
                                placeholder="Search by name or email..."
                                className=" border-0"
                            />
                        </Col>
                    </Row>

                    {/* User Cards */}
                    <Row className="g-4">
                        {[1, 2].map((_, i) => (
                            <Col xs={12} sm={6} md={4} key={i}>
                                <Card className="h-100 text-white" style={{ backgroundColor: '#2c2c2c' }}>
                                    <Card.Body>
                                        <div className="d-flex align-items-center mb-3">
                                            <Image
                                                src={
                                                    i === 0
                                                        ? 'https://t3.ftcdn.net/jpg/06/99/46/60/360_F_699466075_DaPTBNlNQTOwwjkOiFEoOvzDV0ByXR9E.jpg'
                                                        : 'https://media.istockphoto.com/id/1300512215/photo/headshot-portrait-of-smiling-ethnic-businessman-in-office.jpg?s=612x612&w=0&k=20&c=QjebAlXBgee05B3rcLDAtOaMtmdLjtZ5Yg9IJoiy-VY='
                                                }
                                                roundedCircle
                                                width="50"
                                                height="50"
                                                className="me-3"
                                            />
                                            <div>
                                                <h6 className="mb-0">{i === 0 ? 'John Doe' : 'Jane Smith'}</h6>
                                                <small className="text-light">
                                                    {i === 0 ? 'john@example.com' : 'jane@example.com'}
                                                </small>
                                            </div>
                                        </div>

                                        <p className="mb-2">
                                            <Badge bg="secondary">User</Badge>
                                        </p>

                                        <div className="d-flex justify-content-between">
                                            <Link to="/admin/viewuser">
                                                <Button variant="info" size="sm">View</Button>
                                            </Link>
                                            <Button variant={i === 0 ? 'danger' : 'secondary'} size="sm">
                                                {i === 0 ? 'Block' : 'Unblock'}
                                            </Button>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Col>
            </Row>
        </Container>
    );
}

export default ManageUsers;
