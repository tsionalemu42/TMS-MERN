import React, { useState } from "react";
import { Tabs, Tab, Spinner, Alert } from "react-bootstrap";
import CertificatePerSchedule from "../components/Certificate/CertificatePerSchedule";
import CertificatePerTrainee from "../components/Certificate/CertificatePerTrainee";

const CertificateViewPage = () => {
  // You can add state for loading and error handling if needed
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          
          <div className="card shadow-sm">
            <div className="card-header">
              <h6 className="mb-0">Certificates</h6>
            </div>
            <div className="card-body">
              <Tabs defaultActiveKey="perSchedule" className="mb-3">
                <Tab eventKey="perSchedule" title="Certificate Per Schedule">
                  {loading ? (
                    <div className="text-center my-4">
                      <Spinner animation="border" variant="primary" />
                    </div>
                  ) : (
                    <CertificatePerSchedule />
                  )}
                </Tab>
                <Tab eventKey="perTrainee" title="Certificate Per Trainee">
                  {loading ? (
                    <div className="text-center my-4">
                      <Spinner animation="border" variant="primary" />
                    </div>
                  ) : (
                    <CertificatePerTrainee />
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
    </div>
  );
};

export default CertificateViewPage;
