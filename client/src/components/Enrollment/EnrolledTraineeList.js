import React, { useState, useEffect } from "react";
import axios from "axios";

const EnrolledList = ({
  scheduleId,
  refreshData,
  onUnenrollSuccess,
  scheduleStartDate,
}) => {
  const [enrolledTrainees, setEnrolledTrainees] = useState([]);
  const [selectedTrainees, setSelectedTrainees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showApprovalConfirm, setShowApprovalConfirm] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [isApproved, setIsApproved] = useState(false); // Approval flag
  const [list, setList] = useState([]);

  // Fetch enrolled trainees
  useEffect(() => {
    if (scheduleId) {
      setLoading(true);
      setError(null);
      axios
        .get(`/api/enrollments/enrolled/${scheduleId}`)
        .then((response) => {
          setEnrolledTrainees(response.data);
        })
        .catch((error) => {
          setError(
            error.response?.data?.message ||
              "Failed to fetch enrolled trainees. Please try again."
          );
        })
        .finally(() => setLoading(false));
    }
  }, [scheduleId]);

  // Check if enrollment is approved via API
  // Removed successMessage from dependency so it only runs on scheduleId change.
  useEffect(() => {
    if (scheduleId) {
      axios
        .get(`/api/enrollments/isApproved/${scheduleId}`)
        .then((response) => {
          setIsApproved(response.data.isApproved);
        })
        .catch((error) => {
          console.error("Failed to check approval status", error);
        });
    }
  }, [scheduleId]);

  // Handle checkbox changes
  const handleCheckboxChange = (traineeId) => {
    setSelectedTrainees((prevSelected) =>
      prevSelected.includes(traineeId)
        ? prevSelected.filter((id) => id !== traineeId)
        : [...prevSelected, traineeId]
    );
  };

  // Select all
  const handleSelectAll = () => {
    if (selectedTrainees.length === enrolledTrainees.length) {
      setSelectedTrainees([]);
    } else {
      setSelectedTrainees(
        enrolledTrainees.map((trainee) => trainee.trainee_id)
      );
    }
  };

  const approveEnrollmentConfirmation = () => {
    setShowApprovalConfirm(false); // Close the modal
    approveEnrollment(); // Proceed with approval
  };

  // Unenroll trainees
  const confirmUnEnroll = async () => {
    setShowConfirm(false);
    setLoading(true);
    setError(null);

    if (selectedTrainees.length === 0) {
      setError("Please select at least one trainee to unenroll.");
      setLoading(false);
      return;
    }

    try {
      await axios.post(`/api/enrollments/unenroll`, {
        scheduleId,
        traineeIds: selectedTrainees,
      });
      setSuccessMessage("Trainees unenrolled successfully!");
      setTimeout(() => setSuccessMessage(null), 5000);
      setSelectedTrainees([]);
      if (onUnenrollSuccess) {
        onUnenrollSuccess();
      } else {
        const response = await axios.get(
          `/api/enrollments/enrolled/${scheduleId}`
        );
        setEnrolledTrainees(response.data);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to unenroll trainees. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Update trainee status
  const updateTraineeStatus = async (status) => {
    if (!["Completed", "Incomplete", "Canceled"].includes(status)) {
      setError("Invalid status provided.");
      return;
    }
    if (selectedTrainees.length === 0) {
      setError("No trainees selected.");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      await axios.post("/api/enrollments/update-status", {
        scheduleId,
        traineeIds: selectedTrainees,
        status,
      });
      setEnrolledTrainees((prevTrainees) =>
        prevTrainees.map((trainee) =>
          selectedTrainees.includes(trainee.trainee_id)
            ? { ...trainee, status }
            : trainee
        )
      );
      setSuccessMessage(`Status updated to ${status}`);
      setTimeout(() => setSuccessMessage(null), 5000);
      setSelectedTrainees([]);
    } catch (error) {
      setError("Failed to update trainee status. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Approve enrollment
  const approveEnrollment = async () => {
    if (!scheduleId) {
      setError("Schedule ID is required to approve the enrollment.");
      return;
    }
    try {
      setLoading(true);
      setError(null);
      setSuccessMessage(null);
      const response = await axios.post("/api/enrollments/approve-status", {
        scheduleId,
      });
      if (response?.data?.message) {
        setSuccessMessage(response.data.message);
      } else {
        setSuccessMessage("Enrollment approved successfully!");
      }
      // Mark enrollment as approved and clear selection
      setIsApproved(true);
      setSelectedTrainees([]);
      if (refreshData) {
        refreshData();
      } else {
        setList([]);
      }
      setTimeout(() => setSuccessMessage(null), 5000);
    } catch (error) {
      console.error("Approval error:", error);
      const errorMessage =
        error.response?.data?.message ||
        "Failed to approve the enrollment. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const isScheduleStarted = scheduleStartDate
    ? new Date(scheduleStartDate) <= new Date()
    : false;

  return (
    <div className="container my-4">
      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}
      {error && <div className="alert alert-danger">{error}</div>}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Please wait...</p>
        </div>
      )}
      {enrolledTrainees.length > 0 && !loading && (
        <div className="mb-4">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    className="form-check-input"
                    disabled={isApproved}
                    checked={
                      selectedTrainees.length === enrolledTrainees.length
                    }
                    onChange={handleSelectAll}
                  />
                </th>
                <th>Trainee Full Name</th>
                <th>Organization</th>
                <th>Request Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {enrolledTrainees.map((trainee) => (
                <tr key={trainee.trainee_id}>
                  <td>
                    <input
                      type="checkbox"
                      className="form-check-input"
                      disabled={isApproved}
                      checked={selectedTrainees.includes(trainee.trainee_id)}
                      onChange={() => handleCheckboxChange(trainee.trainee_id)}
                    />
                  </td>
                  <td>{trainee.full_name}</td>
                  <td>{trainee.organization}</td>
                  <td>{new Date(trainee.request_date).toLocaleDateString()}</td>
                  <td>{trainee.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {enrolledTrainees.length === 0 && !loading && (
        <div className="alert alert-info">
          No trainees found for this schedule.
        </div>
      )}
      <div className="text-end">
        <div className="d-flex justify-content-end gap-3">
          <button
            onClick={() => setShowConfirm(true)}
            className="btn btn-secondary"
            disabled={selectedTrainees.length === 0 || loading || isApproved}
          >
            {loading ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                UnEnrolling...
              </>
            ) : (
              "Unenroll"
            )}
          </button>
          <button
            className="btn btn-secondary"
            disabled={
              selectedTrainees.length === 0 ||
              loading ||
              isApproved ||
              !isScheduleStarted
            }
            onClick={() => updateTraineeStatus("Completed")}
          >
            Completed
          </button>
          <button
            className="btn btn-secondary"
            disabled={
              selectedTrainees.length === 0 ||
              loading ||
              isApproved ||
              !isScheduleStarted
            }
            onClick={() => updateTraineeStatus("Incomplete")}
          >
            Incomplete
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => updateTraineeStatus("Canceled")}
            disabled={selectedTrainees.length === 0 || loading || isApproved}
          >
            Reject
          </button>
          <button
            className="btn btn-primary"
            disabled={
              selectedTrainees.length === 0 ||
              loading ||
              isApproved ||
              !isScheduleStarted
            }
            onClick={() => setShowApprovalConfirm(true)}
          >
            {isApproved ? "Approved" : "Approve"}
          </button>
        </div>
      </div>
      {/* Approval Confirmation Modal */}
      {showApprovalConfirm && (
        <div className="modal show" style={{ display: "block" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Approval</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowApprovalConfirm(false)}
                ></button>
              </div>
              <div className="modal-body">
                Are you sure you want to approve the selected trainees?
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowApprovalConfirm(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  onClick={approveEnrollmentConfirmation}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Unenrollment Confirmation Modal */}
      {showConfirm && (
        <div className="modal show" style={{ display: "block" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Unenrollment</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowConfirm(false)}
                ></button>
              </div>
              <div className="modal-body">
                Are you sure you want to unenroll the selected trainees?
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowConfirm(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={confirmUnEnroll}>
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnrolledList;
