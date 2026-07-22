import React, { useState } from 'react';
import API from '../api/axios';
import { Container, Form, Button, Card, Alert, Spinner, Row, Col } from 'react-bootstrap';
import { UserPlus, User, Mail, Phone, Calendar, Activity } from 'lucide-react';

const RegisterPatient = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        age: '',
        gender: 'Male',
        medicalHistory: ''
    });

    const [loading, setLoading] = useState(false);
    const [registeredId, setRegisteredId] = useState(null);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setRegisteredId(null);
        setError('');

        // Payload with password field to prevent MySQL null error
        const payload = {
            user: {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                password: 'password123',
                role: 'PATIENT'
            },
            age: parseInt(formData.age),
            gender: formData.gender,
            medicalHistory: formData.medicalHistory
        };

        API.post('/patients', payload)
            .then((res) => {
                setLoading(false);
                setRegisteredId(res.data.id || 'Successfully Registered');
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    age: '',
                    gender: 'Male',
                    medicalHistory: ''
                });
            })
            .catch((err) => {
                setLoading(false);
                console.error(err);
                setError('Patient register nahi ho saka. Nayi Email try karein!');
            });
    };

    return (
        <Container className="my-4" style={{ maxWidth: '650px' }}>
            <Card className="shadow-sm border-0">
                <Card.Body className="p-4">
                    <h3 className="text-primary fw-bold mb-4 d-flex align-items-center gap-2">
                        <UserPlus size={28} />
                        <span>New Patient Registration</span>
                    </h3>

                    {registeredId && (
                        <Alert variant="success">
                            <strong>Registration Successful!</strong> Aapka Patient ID hai: <strong>#{registeredId}</strong> (Is ID ko Appointment Book karne ke liye use karein).
                        </Alert>
                    )}

                    {error && <Alert variant="danger">{error}</Alert>}

                    <Form onSubmit={handleSubmit}>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                        <User size={16} /> <span>Full Name</span>
                                    </Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        placeholder="Enter full name"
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
                                        placeholder="patient@example.com"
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

                            <Col md={3}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                        <Calendar size={16} /> <span>Age</span>
                                    </Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="age"
                                        placeholder="Age"
                                        value={formData.age}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>

                            <Col md={3}>
                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold">Gender</Form.Label>
                                    <Form.Select name="gender" value={formData.gender} onChange={handleChange}>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-4">
                            <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                <Activity size={16} /> <span>Medical History / Allergies</span>
                            </Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={2}
                                name="medicalHistory"
                                placeholder="Any existing conditions..."
                                value={formData.medicalHistory}
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Button variant="primary" type="submit" className="w-100 fw-bold py-2" disabled={loading}>
                            {loading ? (
                                <span>
                                    <Spinner animation="border" size="sm" className="me-2" />
                                    Registering...
                                </span>
                            ) : (
                                <span>Register Patient</span>
                            )}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default RegisterPatient;