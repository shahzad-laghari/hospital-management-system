import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Stethoscope, UserPlus, Calendar, Activity } from 'lucide-react';
import heroImg from '../assets/hero-banner.jpg';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <div className="hero-bg mb-5">
                <Container>
                    <Row className="align-items-center gy-5">
                        <Col lg={6}>
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill fw-bold mb-3 d-inline-flex align-items-center gap-2">
                                    <Activity size={16} /> Next-Gen Healthcare Platform
                                </span>
                                <h1 className="display-4 fw-extrabold text-dark mb-3 lh-sm">
                                    Smart Hospital Management <span className="text-primary">Made Simple.</span>
                                </h1>
                                <p className="lead text-muted mb-4 fs-5">
                                    Streamline doctor schedules, patient registrations, and instant online appointment bookings with an integrated modern medical system.
                                </p>

                                <div className="d-flex flex-wrap gap-3">
                                    <Link to="/book-appointment">
                                        <Button className="btn-glow-primary d-flex align-items-center gap-2">
                                            <Calendar size={20} /> Book Appointment
                                        </Button>
                                    </Link>
                                    <Link to="/register-patient">
                                        <Button variant="outline-dark" className="px-4 py-2 rounded-3 fw-bold" style={{ borderRadius: '12px' }}>
                                            Register Patient
                                        </Button>
                                    </Link>
                                </div>
                            </motion.div>
                        </Col>

                        {/* Hero Interactive Image */}
                        <Col lg={6}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                className="position-relative text-center"
                            >
                                <img
                                    src={heroImg}
                                    alt="Modern Hospital Management System"
                                    className="img-fluid rounded-4 shadow-lg border"
                                    style={{ maxHeight: '420px', width: '100%', objectFit: 'cover' }}
                                />
                            </motion.div>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Quick Action Modules */}
            <Container className="my-5">
                <div className="text-center mb-5">
                    <h2 className="fw-bold text-dark">Portal Features & Services</h2>
                    <p className="text-muted">Manage hospital operations effortlessly with dedicated modules.</p>
                </div>

                <Row className="g-4">
                    {[
                        { title: 'Doctors Directory', desc: 'View top qualified specialists & consultation fees.', icon: Stethoscope, link: '/doctors', color: '#2563eb' },
                        { title: 'Patient Registration', desc: 'Create medical profiles & auto-generate unique Patient IDs.', icon: UserPlus, link: '/register-patient', color: '#0d9488' },
                        { title: 'Appointment Booking', desc: 'Schedule real-time consultations with doctors instantly.', icon: Calendar, link: '/book-appointment', color: '#d97706' },
                        { title: 'Admin Dashboard', desc: 'Track bookings & confirm or cancel appointments live.', icon: Activity, link: '/appointments', color: '#907ab6' },
                    ].map((item, index) => (
                        <Col md={6} lg={3} key={index}>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                            >
                                <Link to={item.link} className="text-decoration-none">
                                    <Card className="glass-card h-100 p-3 border-0">
                                        <Card.Body>
                                            <div
                                                className="p-3 rounded-4 d-inline-block mb-3"
                                                style={{ backgroundColor: `${item.color}15`, color: item.color }}
                                            >
                                                <item.icon size={28} />
                                            </div>
                                            <h5 className="fw-bold text-dark">{item.title}</h5>
                                            <p className="text-muted small m-0">{item.desc}</p>
                                        </Card.Body>
                                    </Card>
                                </Link>
                            </motion.div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default Home;