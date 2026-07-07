import React from 'react';
import { Navbar, Nav, Container, Dropdown, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaUser } from 'react-icons/fa';

function Header() {

  return (
    <Navbar expand="lg" bg="light" variant="light" className="shadow-sm sticky-top">
      <Container>
        {/* Logo */}
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
          <span style={{ color: '#0d6efd' }}>L</span>ist
          <span style={{ color: '#0d6efd' }}>L</span>oop
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarNav" />

        <Navbar.Collapse id="navbarNav">
          <Nav className="ms-auto align-items-center gap-3 text-center text-md-start w-100 justify-content-end">
            {/* Main Nav Links */}
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/products">Products</Nav.Link>

            {/* Account / Login */}
              <Dropdown align="end">
                <Dropdown.Toggle variant="outline-primary" className="d-flex align-items-center gap-1">
                  <FaUser /> My Account
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/userprofile">
                    My Profile
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={() => alert('Logged out')}>
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
              <Button variant="primary" as={Link} to="/login" className="d-flex align-items-center gap-1">
                <FaUser /> Login
              </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
