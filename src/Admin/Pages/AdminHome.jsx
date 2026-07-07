import React from 'react';
import { Row, Col, Card, Container } from 'react-bootstrap';
import SideBar from '../Components/SideBar';
import { FaUsers, FaBoxOpen, FaClock } from 'react-icons/fa';

function AdminHome() {
  return (
    <div className="d-flex" style={{ minHeight: '100vh', backgroundColor: '#212529' }}>
      <SideBar />

      <div className="flex-grow-1 p-4 text-white">
        <h2 className="fw-bold mb-3">Welcome to Admin Dashboard</h2>
        <p className="">Manage users, products, reports, and platform insights.</p>

        {/* Quick Stats */}
        <Container fluid>
          <Row className="g-3 mt-4">
            <Col md={4}>
              <Card className="text-white shadow-sm border-0" style={{ backgroundColor: '#0d6efd' }}>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6>Total Users</h6>
                      <h3>1,250</h3>
                    </div>
                    <FaUsers size={40} />
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="text-white shadow-sm border-0" style={{ backgroundColor: '#198754' }}>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6>Products Listed</h6>
                      <h3>3,420</h3>
                    </div>
                    <FaBoxOpen size={40} />
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="text-dark shadow-sm border-0" style={{ backgroundColor: '#ffc107' }}>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6>Pending Approvals</h6>
                      <h3>27</h3>
                    </div>
                    <FaClock size={40} />
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Analytics Section Placeholder */}
          <Row className="mt-5">
            <Col>
              <Card className="shadow-sm border-0 bg-dark text-white">
                <Card.Body>
                  <h5 className="fw-bold mb-3">Platform Analytics (Coming Soon)</h5>
                  <p className="">This section can display charts like user growth, most listed categories, etc.</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default AdminHome;
