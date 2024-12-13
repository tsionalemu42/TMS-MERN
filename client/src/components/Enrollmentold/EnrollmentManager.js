import React, { useState, useEffect } from "react";
import axios from "axios";
import EnrolledTrainees from "./EnrolledTrainees";
import EligibleTrainees from "./EligibleTrainees";

const EnrollmentManager = ({
  scheduleId,
  enrolledTrainees,
  eligibleTrainees,
  setEnrolledTrainees,
  setEligibleTrainees,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Function to fetch enrolled and eligible trainees
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const enrolledResponse = await axios.get(`/api/enrollments/enrolled-trainees/${scheduleId}`);
      const eligibleResponse = await axios.get(`/api/enrollments/${scheduleId}/eligible-trainees`);

      console.log("Enrolled Trainees: ", enrolledResponse.data);
      console.log("eligible Trainees: ", eligibleResponse.data);

      // Set data into the parent component state
      setEnrolledTrainees(enrolledResponse.data || []);
      setEligibleTrainees(eligibleResponse.data || []);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Failed to load data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch data when scheduleId is available or changes
  useEffect(() => {
    if (scheduleId) {
      fetchData();
    } else {
      setError("Invalid Schedule ID.");
    }
  }, [scheduleId]);

  return (
    <div className="container">
      {error && <div className="alert alert-danger">{error}</div>}
      {isLoading ? (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <>
          <div className="row">
            {/* Enrolled List */}
            <div className="col-12 col-md-6 mb-4">
              <div className="card">
                <div className="card-header">
                <h5>Eligible Trainees</h5>
                </div>
                <div className="card-body">
                  <EligibleTrainees
                    scheduleId={scheduleId}
                    eligibleTrainees={eligibleTrainees}
                    setEnrolledTrainees={setEnrolledTrainees}
                    seteligibleTrainees={setEligibleTrainees}
                  />
                </div>
              </div>
            </div>

            {/* Enrollment Form */}
            <div className="col-12 col-md-6 mb-4">
              <div className="card">
                <div className="card-header">
                  
                <h5>Enrolled Trainees</h5>
                </div>
                <div className="card-body">
                  <EnrolledTrainees
                    enrolledTrainees={enrolledTrainees}
                    setEnrolledTrainees={setEnrolledTrainees}
                    setEligibleTrainees={setEligibleTrainees}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default EnrollmentManager;
