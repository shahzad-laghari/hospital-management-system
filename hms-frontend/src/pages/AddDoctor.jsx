import React, { useState } from 'react';
import API from '../api/axios';
import { Container, Form, Button, Card, Alert, Spinner, Row, Col } from 'react-bootstrap';
import { UserPlus, User, Mail, Phone, Award, Stethoscope, DollarSign } from 'lucide-react';

const AddDoctor = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        specialization: '',
        qualification: 'MBBS, FCPS',
        experienceYears: '',
        consultationFee: ''
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccess(false);
        setError('');

        // Spring Boot Doctor Entity Payload
        const payload = {
            user: {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                password: 'password123', // Default password for MySQL constraint
                role: 'DOCTOR'
            },
            specialization: formData.specialization,
            qualification: formData.qualification,
            experienceYears: parseInt(formData.experienceYears),
            consultationFee: parseFloat(formData.consultationFee)
        };

        API.post('/doctors', payload)
            .then(() => {
                setLoading(false);
                setSuccess(true);
                // Form reset
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    specialization: '',
                    qualification: 'MBBS, FCPS',
                    experienceYears: '',
                    consultationFee: ''
                });
            })
            .catch((err) => {
                setLoading(false);
                console.error(err);
                setError('Doctor add karne mein error aaya. Email check karein ke unique hai ya nahi!');
            });
    };

    return (
        <Container className="my-4" style={{ maxWidth: '650px' }}>
            <Card className="shadow-sm border-0">
                <Card.Body className="p-4">
                    <h3 className="text-primary fw-bold mb-4 d-flex align-items-center gap-2">
                        <UserPlus size={28} />
                        <span>Add New Doctor</span>
                    </h3>

                    {success && (
                        <Alert variant="success">
                            <strong>Success!</strong> Naya Doctor successfully add ho gaya hai aur Doctors List mein show ho jayega.
                        </Alert>
                    )}

                    {error && <Alert variant="danger">{error}</Alert>}

                    <Form onSubmit={handleSubmit}>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                        <User size={16} /> <span>Doctor Name</span>
                                    </Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        placeholder="Dr. Ali Khan"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>

                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                        <Mail size={16} /> <span>Email Address</span>
                                    </Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        placeholder="doctor@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                        <Phone size={16} /> <span>Phone Number</span>
                                    </Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="phone"
                                        placeholder="0300-1234567"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>

                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                        <Stethoscope size={16} /> <span>Specialization</span>
                                    </Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="specialization"
                                        placeholder="e.g. Cardiology, Dermatology"
                                        value={formData.specialization}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                        <Award size={16} /> <span>Qualification</span>
                                    </Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="qualification"
                                        placeholder="MBBS, FCPS"
                                        value={formData.qualification}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>

                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold">Experience (Years)</Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="experienceYears"
                                        placeholder="e.g. 5"
                                        value={formData.experienceYears}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>

                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                        <DollarSign size={16} /> <span>Fee (Rs.)</span>
                                    </Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="consultationFee"
                                        placeholder="e.g. 2000"
                                        value={formData.consultationFee}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Button variant="primary" type="submit" className="w-100 fw-bold py-2 mt-2" disabled={loading}>
                            {loading ? (
                                <span>
                                    <Spinner animation="border" size="sm" className="me-2" />
                                    Adding Doctor...
                                </span>
                            ) : (
                                <span>Add Doctor</span>
                            )}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default AddDoctor;