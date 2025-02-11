import React, { useState } from "react";
import {
  Form,
  Button,
  Container,
  Row,
  Col,
  Alert,
  Spinner,
} from "react-bootstrap";
import ReportSchedule from "../../components/Report/ReportSchedule";
import "bootstrap/dist/css/bootstrap.min.css";

const ScheduleReportPage = () => {
  const [startDate, setStartDate] = useState("2023-01-01");
  const [endDate, setEndDate] = useState("2023-12-31");
  const [trainingType, setTrainingType] = useState("");
  const [roleId, setRoleId] = useState("");
  const [validated, setValidated] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerateReport = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (
      form.checkValidity() === false ||
      new Date(startDate) > new Date(endDate)
    ) {
      event.stopPropagation();
      setError(
        "Please ensure all fields are valid and the start date is not after the end date."
      );
    } else {
      setError(null);
      setLoading(true);
      setRefreshKey((prevKey) => prevKey + 1);
    }
    setValidated(true);
  };

  return (
    <Container className="my-5">
      <h1 className="text-center mb-4">Training Report</h1>

      <Form noValidate validated={validated} onSubmit={handleGenerateReport}>
        <Row className="mb-4">
          <Form.Group as={Col} md="3" controlId="startDate">
            <Form.Label>Start Date</Form.Label>
            <Form.Control
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
            <Form.Control.Feedback type="invalid">
              Please provide a valid start date.
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group as={Col} md="3" controlId="endDate">
            <Form.Label>End Date</Form.Label>
            <Form.Control
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
            <Form.Control.Feedback type="invalid">
              Please provide a valid end date.
            </Form.Control.Feedback>
          </Form.Group>
          {/* <Form.Group as={Col} md="3" controlId="trainingType">
            <Form.Label>Training Type</Form.Label>
            <Form.Control
              type="text"
              value={trainingType}
              onChange={(e) => setTrainingType(e.target.value)}
            />
          </Form.Group>
          <Form.Group as={Col} md="3" controlId="roleId">
            <Form.Label>Role ID</Form.Label>
            <Form.Control
              type="text"
              value={roleId}
              onChange={(e) => setRoleId(e.target.value)}
            />
          </Form.Group> */}
        </Row>
        <Row className="mb-4">
          <Col className="d-flex justify-content">
            <Button type="submit">Generate Report</Button>
          </Col>
        </Row>
      </Form>

      {error && (
        <Alert variant="danger" onClose={() => setError(null)} dismissible>
          {error}
        </Alert>
      )}

      {loading ? (
        <div className="d-flex justify-content-center">
          <Spinner animation="border" />
        </div>
      ) : (
        <ReportSchedule
          key={refreshKey}
          startDate={startDate}
          endDate={endDate}
          trainingType={trainingType}
          roleId={roleId}
          setLoading={setLoading}
        />
      )}
    </Container>
  );
};

export default ScheduleReportPage;
