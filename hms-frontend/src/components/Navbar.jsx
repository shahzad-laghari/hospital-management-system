import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Navbar as BSNavbar, Nav } from 'react-bootstrap';
import { Activity } from 'lucide-react';

const CustomNavbar = () => {
    return (
        <BSNavbar bg="primary" variant="dark" expand="lg" className="shadow-sm mb-4">
            <Container>
                <BSNavbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 fw-bold fs-4">
                    <Activity size={28} className="text-info" />
                    <span>HMS Portal</span>
                </BSNavbar.Brand>
                <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
                <BSNavbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto fs-6 fw-semibold gap-3">
                        <Nav.Link as={Link} to="/">Doctors</Nav.Link>
                        <Nav.Link as={Link} to="/add-doctor">Add Doctor</Nav.Link>
                        <Nav.Link as={Link} to="/register-patient">Register Patient</Nav.Link>
                        <Nav.Link as={Link} to="/book-appointment">Book Appointment</Nav.Link>
                        <Nav.Link as={Link} to="/appointments">Dashboard</Nav.Link>
                    </Nav>
                </BSNavbar.Collapse>
            </Container>
        </BSNavbar>
    );
};

export default CustomNavbar;