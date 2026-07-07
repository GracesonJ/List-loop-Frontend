import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

function EditUserInfo() {
    const [show, setShow] = useState(false);

    // Handlers
    const handleShow = () => setShow(true);
    const handleClose = () => setShow(false);

    return (
        <>
           
            <div className="text-center my-3">
                <Button variant="outline-primary" size="sm" onClick={handleShow}>
                    Edit Profile
                </Button>
            </div>

          
            <Modal show={show} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Edit Profile</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" controlId="formName">
                            <Form.Label>Name</Form.Label>
                            <Form.Control type="text" placeholder="Enter name" />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formEmail">
                            <Form.Label>Email</Form.Label>
                            <Form.Control type="email" placeholder="Enter email" />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formEmail">
                            <Form.Label>Contact Number</Form.Label>
                            <Form.Control type="email" placeholder="Enter Contact Number" />
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formFile">
                            <Form.Label>Profile Picture</Form.Label>
                            <Form.Control type="file" />
                        </Form.Group>
                    </Form>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button variant="primary" disabled>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default EditUserInfo;
