import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  const handleSwitchMode = () => {
    setIsLogin(!isLogin);
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: '100%', maxWidth: '420px' }} className="p-4 shadow">
        <h3 className="text-center mb-4 fw-bold">{isLogin ? 'Login' : 'Register'}</h3>

        <Form>
          {!isLogin && (
            <>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" placeholder="Enter full name" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control type="text" placeholder="Enter phone number" />
              </Form.Group>
            </>
          )}

          <Form.Group className="mb-3">
            <Form.Label>Email address</Form.Label>
            <Form.Control type="email" placeholder="Enter email" />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Password</Form.Label>
            <Form.Control type="password" placeholder="Password" />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100">
            {isLogin ? 'Login' : 'Register'}
          </Button>
        </Form>

        <div className="text-center mt-3">
          {isLogin ? (
            <p>
              Don't have an account?{' '}
              <span className="text-primary fw-semibold" style={{ cursor: 'pointer' }} onClick={handleSwitchMode}>
                Register
              </span>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <span className="text-primary fw-semibold" style={{ cursor: 'pointer' }} onClick={handleSwitchMode}>
                Login
              </span>
            </p>
          )}
        </div>
      </Card>
    </Container>
  );
}

export default Auth;
