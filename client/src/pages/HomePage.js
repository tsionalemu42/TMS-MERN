import React from "react";
import { Container, Row, Col, Card, Table } from "react-bootstrap";

import { Accordion } from "react-bootstrap";
import ActiveTrainees from "../components/Dashboard/ActiveTrainees";
import PendedTrainees from "../components/Dashboard/PendedTrainees";
import ActiveSessions from "../components/Dashboard/ActiveSessions";
import Rooms from "../components/Dashboard/Rooms";
import TotalTrainees from "../components/Dashboard/TotalTrainees";
import TotalOrganizations from "../components/Dashboard/TotalOrganizations";
import TotalRoles from "../components/Dashboard/TotalRoles";
import TotalCourses from "../components/Dashboard/TotalCourses";
import EnrollmentChart from "../components/Dashboard/OrganizationChart";
import YearlyStatusChart from "../components/Dashboard/YearlyStatusChart";
import AnnualProgressChart from "../components/Dashboard/AnnualProgressChart";
import TotalTraineesPerRoleChart from "../components/Dashboard/TotalTraineesPerRoleChart";
import CurrentYearTraineesPerRoleChart from "../components/Dashboard/CurrentYearTraineesPerRoleChart";
import EthiopianDatePicker from "../components/Utils/EthiopianDatePicker";

const CollapsiblePanel = () => {
    return (
        <Accordion defaultActiveKey="0">
            <Accordion.Item eventKey="0">
                <Accordion.Header><b>Dashboard Overview</b></Accordion.Header>
                    <Accordion.Body className="bg-light" style={{ backgroundcolor: "#FFAF50" }}>
                        <div 
                            style={{
                                border: "1px solid #ddd",
                                borderRadius: "8px",
                                padding: "15px",
                                backgroundColor: "#f0f4f8",
                                display: "flex",   // This ensures that inner content is laid out properly
                                flexDirection: "column", // Aligns children vertically
                                gap: "15px",       // Adds space between elements
                            }}
                            >
                            <div>
                                <EthiopianDatePicker/>
                            </div>

                            
                            <main style={{ marginTop: "5px", padding: "10px" }}>
                                <Container fluid>
                                    <Row>
                                        <Col md={3} sm={6} className="mb-4">
                                            <ActiveTrainees/>
                                        </Col>
                                        <Col md={3} sm={6} className="mb-4">                  
                                            <PendedTrainees/>                                
                                        </Col>
                                        <Col md={3} sm={6} className="mb-4">
                                            <ActiveSessions/>
                                        </Col>
                                        <Col md={3} sm={6} className="mb-4">
                                            <Rooms/>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col md={3} sm={6} className="mb-4" style={{ height: '20%' }}>
                                            <TotalTraineesPerRoleChart/>
                                        </Col>
                                        <Col md={3} sm={6} className="mb-4" style={{ height: '20%' }}>
                                            <CurrentYearTraineesPerRoleChart/>
                                        </Col>
                                        <Col md={6} sm={12} className="mb-4" style={{ height: '40%' }}>
                                            <AnnualProgressChart/>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col md={6} sm={12} className="mb-4">
                                            <YearlyStatusChart/>
                                        </Col>
                                        <Col md={6} sm={12} className="mb-4">
                                            <EnrollmentChart/>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col md={3} sm={6} className="mb-4">
                                            <TotalTrainees/>
                                        </Col>
                                        <Col md={3} sm={6} className="mb-4">                  
                                            <TotalOrganizations/>                                
                                        </Col>
                                        <Col md={3} sm={6} className="mb-4">
                                            <TotalRoles/>
                                        </Col>
                                        <Col md={3} sm={6} className="mb-4">
                                            <TotalCourses/>
                                        </Col>
                                    </Row>

                        </Container>
                    </main>
                </div>

                </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="1">
                <Accordion.Header><b>Notifications</b></Accordion.Header>
                <Accordion.Body>
                    Notification feature under construction...
                </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2">
                <Accordion.Header><b>Upcoming and Inprogress Schedules</b></Accordion.Header>
                <Accordion.Body>
                    Upcoming and inprogress schedules under construction...
                </Accordion.Body>
            </Accordion.Item>

        </Accordion>
    );
};


export default CollapsiblePanel;