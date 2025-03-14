import React, { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";
import { Tabs, Tab, Spinner, Alert } from "react-bootstrap";
import EnrollmentForm from "../components/Enrollment/EnrollmentForm";
import ScheduleDetail from "../components/Schedule/ScheduleDetail";
import EnrolledList from "../components/Enrollment/EnrolledTraineeList";

const EnrollmentPage = () => {
  const [scheduleId, setScheduleId] = useState(null);
  const [scheduleEndDate, setScheduleEndDate] = useState(null);
  const [scheduleStartDate, setScheduleStartDate] = useState(null);

  const [enrolledTrainees, setEnrolledTrainees] = useState([]);
  const [eligibleTrainees, setEligibleTrainees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch trainees when scheduleId changes
  const fetchTrainees = useCallback(async () => {
    if (!scheduleId) return;

    setLoading(true);
    setError(null);

    try {
      const [enrolledResponse, eligibleResponse] = await Promise.all([
        axios.get(`/api/enrollments/enrolled/${scheduleId}`),
        axios.get(`/api/enrollments/${scheduleId}/eligible-trainees`),
      ]);
      setEnrolledTrainees(enrolledResponse.data);
      setEligibleTrainees(eligibleResponse.data);
    } catch (err) {
      console.error("Failed to load trainees:", err);
      setError(
        err.response?.data?.message ||
          "Failed to load trainees. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [scheduleId]);

  useEffect(() => {
    setEnrolledTrainees([]);
    setEligibleTrainees([]);
    fetchTrainees();
  }, [scheduleId, fetchTrainees]);

  const refreshTraineeData = useCallback(() => {
    fetchTrainees();
  }, [fetchTrainees]);

  // Memoization for performance optimization
  const memoizedEnrolledTrainees = useMemo(
    () => enrolledTrainees,
    [enrolledTrainees]
  );
  const memoizedEligibleTrainees = useMemo(
    () => eligibleTrainees,
    [eligibleTrainees]
  );

  // Determine if the Eligible Trainees tab should be shown
  const showEligibleTab = scheduleEndDate
    ? new Date() <= new Date(scheduleEndDate)
    : true;

  // Handler to update schedule details
  const handleScheduleSelect = (schedule) => {
    setScheduleId(schedule._id);
    setScheduleEndDate(schedule.end_date_gc);
    setScheduleStartDate(schedule.start_date_gc);
  };

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <h5 className="text-left my-1">Trainee Enrollment Management</h5>

          <div className="card shadow-sm"> 
            <div className="card-header">
              <ScheduleDetail onScheduleSelect={handleScheduleSelect} />
            </div>
            <div className="card-body">
              {scheduleId ? (
                <Tabs defaultActiveKey="enrolled" className="mb-3">
                  {showEligibleTab && (
                    <Tab eventKey="eligible" title="Eligible Trainees">
                      {loading ? (
                        <div className="text-center my-4">
                          <Spinner animation="border" variant="primary" />
                        </div>
                      ) : memoizedEligibleTrainees.length > 0 ? (
                        <EnrollmentForm
                          scheduleId={scheduleId}
                          eligibleTrainees={memoizedEligibleTrainees}
                          onEnrollSuccess={refreshTraineeData}
                        />
                      ) : (
                        <Alert variant="info" className="text-center">
                          No eligible trainees available for this schedule.
                        </Alert>
                      )}
                    </Tab>
                  )}
                  <Tab eventKey="enrolled" title="Enrolled Trainees">
                    {loading ? (
                      <div className="text-center my-4">
                        <Spinner animation="border" variant="primary" />
                      </div>
                    ) : memoizedEnrolledTrainees.length > 0 ? (
                      <EnrolledList
                        scheduleId={scheduleId}
                        scheduleStartDate={scheduleStartDate}
                        onUnenrollSuccess={refreshTraineeData}
                        refreshData={refreshTraineeData}
                      />
                    ) : (
                      <Alert variant="info" className="text-center">
                        No trainees have been enrolled for this schedule.
                      </Alert>
                    )}
                  </Tab>
                </Tabs>
              ) : (
                <Alert variant="info" className="text-center">
                  Please select a schedule to view enrollment details.
                </Alert>
              )}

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

export default EnrollmentPage;
