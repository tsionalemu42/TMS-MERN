import React, { useState } from "react";
import { Tabs, Tab, Spinner, Alert } from "react-bootstrap";
import CompletedTraineesByYear from "../components/Certificate/CertificateApproval"; // Certificates By Year
import CertificatePerSchedule from "../components/Certificate/CertificatePerSchedule";
import CertificatePerTrainee from "../components/Certificate/CertificatePerTrainee";
import CertificateApprovedList from "../components/Certificate/CertificateApprovedList";

const CertificateApprovalPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // You may add logic to control loading and error state based on API calls in each component.
  // For this example, we assume each component handles its own API calls.

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="card shadow-sm">
            <div className="card-header">
              <h6 className="mb-0">Certificate Approval</h6>
            </div>
            <div className="card-body">
              <Tabs defaultActiveKey="byYear" className="mb-3">
                <Tab eventKey="byYear" title="Unapproved Lists ">
                  {loading ? (
                    <div className="text-center my-4">
                      <Spinner animation="border" variant="primary" />
                    </div>
                  ) : (
                    <CompletedTraineesByYear />
                  )}
                </Tab>
                <Tab eventKey="perSchedule" title="Approved Lists ">
                  {loading ? (
                    <div className="text-center my-4">
                      <Spinner animation="border" variant="primary" />
                    </div>
                  ) : (
                    <CertificateApprovedList />
                  )}
                </Tab>
              </Tabs>
              {error && (
                <Alert variant="danger" className="mt-3">
                  {error}
                </Alert>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* Optional footer */}
      <footer className="text-center mt-4 mb-4 text-muted">
        <p>&copy; 2025 Your Company Name</p>
      </footer>
    </div>
  );
};

export default CertificateApprovalPage;
