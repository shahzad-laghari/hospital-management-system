import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import { Container, Form, Button, Card, Alert, Spinner } from 'react-bootstrap';
import { Calendar, Clock, User, FileText } from 'lucide-react';

const BookAppointment = () => {
    const [doctors, setDoctors] = useState([]);
    const [patientId, setPatientId] = useState('');
    const [doctorId, setDoctorId] = useState('');
    const [appointmentTime, setAppointmentTime] = useState('');
    const [notes, setNotes] = useState('');

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    // Dropdown ke liye doctors fetch karein
    useEffect(() => {
        API.get('/doctors')
            .then((res) => {
                if (Array.isArray(res.data)) {
                    setDoctors(res.data);
                }
            })
            .catch((err) => {
                console.error('Doctors fetch error:', err);
            });
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');

        const payload = {
            patient: { id: parseInt(patientId) },
            doctor: { id: parseInt(doctorId) },
            appointmentTime: appointmentTime,
            notes: notes
        };

        API.post('/appointments/book', payload)
            .then(() => {
                setLoading(false);
                setMessage('Appointment successfully book ho gaya hai!');
                setPatientId('');
                setDoctorId('');
                setAppointmentTime('');
                setNotes('');
            })
            .catch((err) => {
                setLoading(false);
                console.error(err);
                setError('Appointment book nahi ho saka. Patient ID check karein!');
            });
    };

    return (
        <Container className="my-4" style={{ maxWidth: '600px' }}>
            <Card className="shadow-sm border-0">
                <Card.Body className="p-4">
                    <h3 className="text-primary fw-bold mb-4 d-flex align-items-center gap-2">
                        <Calendar size={28} />
                        <span>Book an Appointment</span>
                    </h3>

                    {message && <Alert variant="success">{message}</Alert>}
                    {error && <Alert variant="danger">{error}</Alert>}

                    <Form onSubmit={handleSubmit}>
                        {/* Patient ID */}
                        <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                <User size={18} />
                                <span>Patient ID</span>
                            </Form.Label>
                            <Form.Control
                                type="number"
                                placeholder="Enter Patient ID (e.g. 1)"
                                value={patientId}
                                onChange={(e) => setPatientId(e.target.value)}
                                required
                            />
                        </Form.Group>

                        {/* Select Doctor */}
                        <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                <User size={18} />
                                <span>Select Doctor</span>
                            </Form.Label>
                            <Form.Select
                                value={doctorId}
                                onChange={(e) => setDoctorId(e.target.value)}
                                required
                            >
                                <option value="">-- Select Doctor --</option>
                                {doctors.map((doc) => (
                                    <option key={doc.id} value={doc.id}>
                                        {doc.user ? doc.user.name : 'Dr. Specialist'} ({doc.specialization}) - Rs. {doc.consultationFee}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>

                        {/* Date & Time */}
                        <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                <Clock size={18} />
                                <span>Date & Time</span>
                            </Form.Label>
                            <Form.Control
                                type="datetime-local"
                                value={appointmentTime}
                                onChange={(e) => setAppointmentTime(e.target.value)}
                                required
                            />
                        </Form.Group>

                        {/* Medical Notes */}
                        <Form.Group className="mb-4">
                            <Form.Label className="fw-semibold d-flex align-items-center gap-1">
                                <FileText size={18} />
                                <span>Notes / Reason</span>
                            </Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="Reason for appointment..."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                            />
                        </Form.Group>

                        <Button
                            variant="primary"
                            type="submit"
                            className="w-100 fw-bold py-2"
                            disabled={loading}
                        >
                            {loading ? (
                                <span>
                                    <Spinner animation="border" size="sm" className="me-2" />
                                    Booking...
                                </span>
                            ) : (
                                <span>Confirm Booking</span>
                            )}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default BookAppointment;