import React from 'react';
import { Card, Button, Form } from 'react-bootstrap';
import EditUserInfo from './EditUserInfo';

function UserInfoCard() {
  return (
    <Card className="text-center shadow-sm">
      <Card.Body>
        {/* Static Profile Image */}
        <img
          src="https://t4.ftcdn.net/jpg/03/64/21/11/360_F_364211147_1qgLVxv1Tcq0Ohz3FawUfrtONzz8nq3e.jpg"
          alt="Profile"
          className="rounded-circle mb-3"
          width="100"
          height="100"
          style={{ objectFit: 'cover' }}
        />

        {/* Static User Info */}
        <h5 className="fw-bold">Graceson J</h5>
        <p className="text-muted mb-0 mt-4">+91 7894561230</p>
        <p className="text-muted mb-4">graceson@gmail.com</p>

        <EditUserInfo />
      </Card.Body>
    </Card>
  );
}

export default UserInfoCard;
