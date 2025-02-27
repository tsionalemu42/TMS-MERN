import React, { useState, useEffect } from "react";
import { Table, Spinner, Alert } from "react-bootstrap";
import axios from "axios";

const EnrolledTrainee = ({ schedule_id }) => {
  const [trainees, setTrainees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!schedule_id) return;

    const fetchReport = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `/api/reports/enrolled-report/${schedule_id}`
        );
        if (response.data.success) {
          setTrainees(response.data.data);
        } else {
          setError("Failed to fetch data.");
        }
      } catch (err) {
        setError("Error fetching report. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [schedule_id]);

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Enrolled Trainees Report</h3>

      {loading && <Spinner animation="border" />}
      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && trainees.length === 0 && (
        <Alert variant="info">
          No enrolled trainees found for this schedule.
        </Alert>
      )}

      {!loading && trainees.length > 0 && (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Full Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Organization (EN)</th>
              <th>Organization (AM)</th>
              <th>Focal Person</th>
              <th>Focal Phone</th>
              <th>Location</th>
              <th>Certificate Status</th>
            </tr>
          </thead>
          <tbody>
            {trainees.map((trainee, index) => (
              <tr key={trainee.trainee_id}>
                <td>{index + 1}</td>
                <td>{trainee.full_name}</td>
                <td>{trainee.phone}</td>
                <td>{trainee.email || "N/A"}</td>
                <td>{trainee.organization.name_eng}</td>
                <td>{trainee.organization.name_am}</td>
                <td>{trainee.organization.focal_person}</td>
                <td>{trainee.organization.focal_phone}</td>
                <td>{trainee.organization.location}</td>
                <td>{trainee.certificate_status}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default EnrolledTrainee;
