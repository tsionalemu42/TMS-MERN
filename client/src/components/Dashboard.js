import React from "react";
import { Container, Row, Col, Card, Table } from "react-bootstrap";
import { Line, Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement } from "chart.js";
import { Person, BarChart, FileText, People } from 'react-bootstrap-icons';  // New icon for Trainee

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement);

const Dashboard = () => {
  // Sample data for the charts
  const traineeData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Trainees Enrolled",
        data: [20, 30, 50, 80, 100, 120],
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  const trainingSessionsData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Active Training Sessions",
        data: [5, 7, 8, 9, 12, 15],
        fill: false,
        borderColor: "rgba(153, 102, 255, 1)",
        tension: 0.1,
      },
    ],
  };

  return (
    <div>
      {/* Main Dashboard Content */}
      <main style={{ marginTop: "5px", padding: "10px" }}>
        <Container fluid>
          {/* Title */}
          <h2 className="mb-4">Dashboard Overview</h2>

          <Row>
            {/* Card 1: Trainee Statistics */}
            <Col md={3} sm={6} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <div className="d-flex align-items-center">
                    <Person size={32} color="#4CAF50" className="me-3" /> {/* New Icon for Trainee */}
                    <div>
                      <Card.Title>Trainees</Card.Title>
                      <Card.Text>
                        <h4>120</h4>
                        Total trainees enrolled
                      </Card.Text>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 2: Training Sessions */}
            <Col md={3} sm={6} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <div className="d-flex align-items-center">
                    <BarChart size={32} color="#FF9800" className="me-3" /> {/* Icon */}
                    <div>
                      <Card.Title>Training Sessions</Card.Title>
                      <Card.Text>
                        <h4>15</h4>
                        Active training sessions
                      </Card.Text>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 3: Pending Requests */}
            <Col md={3} sm={6} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <div className="d-flex align-items-center">
                    <FileText size={32} color="#F44336" className="me-3" /> {/* Icon */}
                    <div>
                      <Card.Title>Pending Requests</Card.Title>
                      <Card.Text>
                        <h4>8</h4>
                        Requests waiting approval
                      </Card.Text>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            {/* Card 4: Trainers */}
            <Col md={3} sm={6} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <div className="d-flex align-items-center">
                    <People size={32} color="#2196F3" className="me-3" /> {/* Icon */}
                    <div>
                      <Card.Title>Trainers</Card.Title>
                      <Card.Text>
                        <h4>5</h4>
                        Trainers available
                      </Card.Text>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Graph Section */}
          <Row>
            {/* Trainee Enrollments Bar Chart */}
            <Col md={6} sm={12} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <Card.Title>Trainee Enrollments Over Time</Card.Title>
                  <Bar data={traineeData} options={{ responsive: true }} />
                </Card.Body>
              </Card>
            </Col>

            {/* Active Training Sessions Line Chart */}
            <Col md={6} sm={12} className="mb-4">
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <Card.Title>Active Training Sessions Over Time</Card.Title>
                  <Line data={trainingSessionsData} options={{ responsive: true }} />
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Upcoming and In-Progress Schedules Table */}
          <Row>
            <Col>
              <Card className="shadow-sm h-100">
                <Card.Body>
                  <Card.Title>Upcoming and In-Progress Schedules</Card.Title>
                  <Table striped bordered hover responsive>
                    <thead>
                      <tr>
                        <th>Schedule Name</th>
                        <th>Status</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Training Session 1</td>
                        <td>Upcoming</td>
                        <td>2024-12-05</td>
                        <td>2024-12-10</td>
                      </tr>
                      <tr>
                        <td>Training Session 2</td>
                        <td>In-Progress</td>
                        <td>2024-12-01</td>
                        <td>2024-12-15</td>
                      </tr>
                      <tr>
                        <td>Training Session 3</td>
                        <td>Upcoming</td>
                        <td>2024-12-10</td>
                        <td>2024-12-20</td>
                      </tr>
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            </Col>
          </Row>

        </Container>
      </main>
    </div>
  );
};

export default Dashboard;
