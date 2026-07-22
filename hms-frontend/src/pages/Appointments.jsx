import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { Container, Table, Badge, Button, Card, Spinner, Alert } from 'react-bootstrap';
import { CalendarCheck, CheckCircle, XCircle } from 'lucide-react';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAppointments = () => {
    API.get('/appointments')
      .then((res) => {
        setAppointments(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Appointments fetch karne mein error aaya!');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Status Change API Call (PUT Request)
  const handleStatusChange = (id, newStatus) => {
    API.put(`/appointments/${id}/status?status=${newStatus}`)
      .then(() => {
        // Real-time UI refresh
        fetchAppointments();
      })
      .catch((err) => {
        console.error(err);
        alert('Status update nahi ho saka!');
      });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return <Badge className="badge-confirmed px-3 py-2">CONFIRMED</Badge>;
      case 'CANCELLED':
        return <Badge className="badge-cancelled px-3 py-2">CANCELLED</Badge>;
      default:
        return <Badge className="badge-pending px-3 py-2">PENDING</Badge>;
    }
  };

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2 text-muted">Appointments load ho rahe hain...</p>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <h2 className="fw-bold text-dark d-flex align-items-center gap-2 m-0">
          <CalendarCheck className="text-primary" size={32} />
          <span>Appointments Dashboard</span>
        </h2>
        <Badge bg="secondary" className="fs-6 px-3 py-2">
          Total: {appointments.length}
        </Badge>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <Card className="shadow-sm border-0">
        <Card.Body className="p-0">
          <Table responsive hover className="m-0 align-middle">
            <thead className="table-light">
              <tr>
                <th className="py-3 ps-4">ID</th>
                <th className="py-3">Patient</th>
                <th className="py-3">Doctor</th>
                <th className="py-3">Date & Time</th>
                <th className="py-3">Status</th>
                <th className="py-3 pe-4 text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">
                    Abhi tak koi appointment book nahi hua.
                  </td>
                </tr>
              ) : (
                appointments.map((app) => (
                  <tr key={app.id}>
                    <td className="ps-4 fw-bold">#{app.id}</td>
                    <td>
                      <div className="fw-semibold">
                        {app.patient && app.patient.user ? app.patient.user.name : `Patient ID: ${app.patient?.id}`}
                      </div>
                    </td>
                    <td>
                      <div className="fw-semibold">
                        {app.doctor && app.doctor.user ? app.doctor.user.name : `Doctor ID: ${app.doctor?.id}`}
                      </div>
                      <small className="text-muted">{app.doctor?.specialization}</small>
                    </td>
                    <td>{new Date(app.appointmentTime).toLocaleString()}</td>
                    <td>{getStatusBadge(app.status)}</td>
                    <td className="pe-4 text-end">
                      {app.status === 'PENDING' && (
                        <div className="d-flex justify-content-end gap-2">
                          <Button
                            variant="success"
                            size="sm"
                            className="d-flex align-items-center gap-1"
                            onClick={() => handleStatusChange(app.id, 'CONFIRMED')}
                          >
                            <CheckCircle size={16} /> Confirm
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            className="d-flex align-items-center gap-1"
                            onClick={() => handleStatusChange(app.id, 'CANCELLED')}
                          >
                            <XCircle size={16} /> Cancel
                          </Button>
                        </div>
                      )}
                      {app.status !== 'PENDING' && (
                        <span className="text-muted small">No actions</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Appointments;