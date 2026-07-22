import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { Container, Row, Col, Card, Badge, Spinner, Alert, Form, InputGroup } from 'react-bootstrap';
import { UserCheck, Award, Search } from 'lucide-react';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        API.get('/doctors')
            .then((response) => {
                setDoctors(response.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError('Backend connection error! Check karein ke Spring Boot server run ho raha hai ya nahi.');
                setLoading(false);
            });
    }, []);

    // Filter Doctors by Specialization or Name
    const filteredDoctors = doctors.filter((doc) => {
        const specializationMatch = doc.specialization?.toLowerCase().includes(searchTerm.toLowerCase());
        const nameMatch = doc.user?.name?.toLowerCase().includes(searchTerm.toLowerCase());
        return specializationMatch || nameMatch;
    });

    if (loading) {
        return (
            <Container className="text-center my-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-2 text-muted">Doctors load ho rahe hain...</p>
            </Container>
        );
    }

    return (
        <Container className="my-4">
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4 gap-3">
                <h2 className="text-primary fw-bold m-0">Available Doctors</h2>

                {/* Specialization Search Bar */}
                <div style={{ maxWidth: '350px', width: '100%' }}>
                    <InputGroup>
                        <InputGroup.Text className="bg-white text-muted border-end-0">
                            <Search size={18} />
                        </InputGroup.Text>
                        <Form.Control
                            type="text"
                            placeholder="Search by Specialization or Name..."
                            className="border-start-0 ps-0"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </InputGroup>
                </div>
            </div>

            {error && <Alert variant="danger">{error}</Alert>}

            <Row>
                {filteredDoctors.length === 0 && !error && (
                    <Col>
                        <p className="text-muted text-center my-4">
                            {searchTerm ? `No doctors found matching "${searchTerm}"` : 'Koi Doctor registered nahi hai.'}
                        </p>
                    </Col>
                )}

                {filteredDoctors.map((doc) => (
                    <Col key={doc.id} md={6} lg={4} className="mb-4">
                        <Card className="h-100 shadow-sm border-0">
                            <Card.Body>
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <div className="bg-primary bg-opacity-10 p-3 rounded-circle text-primary">
                                        <UserCheck size={32} />
                                    </div>
                                    <div>
                                        <Card.Title className="mb-1 fw-bold">
                                            {doc.user ? doc.user.name : 'Dr. Specialist'}
                                        </Card.Title>
                                        <Badge bg="info" className="text-dark">
                                            {doc.specialization}
                                        </Badge>
                                    </div>
                                </div>

                                <div className="text-muted small mb-2 d-flex align-items-center gap-2">
                                    <Award size={16} />
                                    <span>Qualification: {doc.qualification || 'MBBS'}</span>
                                </div>

                                <div className="text-muted small mb-2">
                                    <span>Experience: {doc.experienceYears} Years</span>
                                </div>

                                <div className="fw-bold text-success mt-3 fs-5">
                                    <span>Fee: Rs. {doc.consultationFee}</span>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default Doctors;