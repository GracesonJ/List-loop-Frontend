import React from 'react';
import { Container, Row, Col, Table, Button, Badge, Image, Form } from 'react-bootstrap';
import SideBar from '../Components/SideBar';
import { Link } from 'react-router-dom';

function ManageProducts() {
    return (
        <Container fluid className="p-0">
            <Row className="g-0">
                {/* Sidebar */}
                <Col xs={12} md={3} lg={2} style={{ backgroundColor: '#1f1f1f' }}>
                    <SideBar />
                </Col>

                {/* Main Content */}
                <Col xs={12} md={9} lg={10} className="p-4" style={{ backgroundColor: '#212529', color: '#fff' }}>
                    <h3 className="mb-4">Manage Products</h3>

                    {/* Search & Filter */}
                    <Row className="mb-3 g-2">
                        <Col xs={12} md={6}>
                            <Form.Control type="text" placeholder="Search by product name" />
                        </Col>
                        <Col xs={12} md={3}>
                            <Form.Select>
                                <option value="">All Categories</option>
                                <option>Vehicles</option>
                                <option>Furniture</option>
                                <option>Electronics</option>
                                <option>Clothing</option>
                            </Form.Select>
                        </Col>
                        <Col xs={12} md={3}>
                            <Form.Select>
                                <option value="">All Status</option>
                                <option>Pending</option>
                                <option>Approved</option>
                                <option>Rejected</option>
                            </Form.Select>
                        </Col>
                    </Row>

                    {/* Products Table */}
                    <div className="table-responsive">
                        <Table bordered hover variant="dark" className="align-middle text-center">
                            <thead style={{ backgroundColor: '#343a40', color: '#ccc' }}>
                                <tr>
                                    <th>#</th>
                                    <th>Image</th>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Category</th>
                                    <th>Posted By</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* Sample Row 1 */}
                                <tr>
                                    <td>1</td>
                                    <td>
                                        <Image
                                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbsnkalcGaW_yCEpJNDoahkkWVwkAno6hFVA&s"
                                            alt="product"
                                            thumbnail
                                            width="80"
                                            height="60"
                                        />
                                    </td>
                                    <td>Used Bicycle</td>
                                    <td>₹3,500</td>
                                    <td>Vehicles</td>
                                    <td>john@example.com</td>
                                    <td>
                                        <Badge bg="warning">Pending</Badge>
                                    </td>
                                    <td>
                                        <div className="d-flex gap-2 justify-content-center flex-wrap">
                                            <Link to="/admin/viewproduct">
                                                <Button variant="info" size="sm">View</Button>
                                            </Link>
                                            <Button variant="success" size="sm">Approve</Button>
                                            <Button variant="danger" size="sm">Reject</Button>
                                        </div>
                                    </td>
                                </tr>

                                {/* Sample Row 2 */}
                                <tr>
                                    <td>2</td>
                                    <td>
                                        <Image
                                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbsnkalcGaW_yCEpJNDoahkkWVwkAno6hFVA&s"
                                            alt="product"
                                            thumbnail
                                            width="80"
                                            height="60"
                                        />
                                    </td>
                                    <td>Dining Table</td>
                                    <td>₹7,500</td>
                                    <td>Furniture</td>
                                    <td>jane@example.com</td>
                                    <td>
                                        <Badge bg="success">Approved</Badge>
                                    </td>
                                    <td>
                                        <div className="d-flex gap-2 justify-content-center flex-wrap">
                                            <Link to="/admin/viewproduct">
                                                <Button variant="info" size="sm">View</Button>
                                            </Link>
                                            <Button variant="success" size="sm">Approve</Button>
                                            <Button variant="danger" size="sm">Reject</Button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
                    </div>
                </Col>
            </Row>
        </Container>
    );
}

export default ManageProducts;
