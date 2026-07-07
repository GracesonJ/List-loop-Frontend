import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import UserInfoCard from '../Components/UserInfoCard';
import UserProductsList from '../Components/UserProductsList';

function UserProfile() {
  return (
    <Container className="py-5">
      <h2 className=" mb-4">Welcome <span className='text-primary'>Graceson</span></h2>
      <Row>
        {/* Left: User Info */}
        <Col md={4} className="mb-4">
          <UserInfoCard />
        </Col>

        {/* Right: Listings */}
        <Col md={8}>
          <UserProductsList/>
        </Col>
      </Row>
    </Container>
  );
}

export default UserProfile;
