// EnrollmentList.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const EnrollmentList = () => {
  const { scheduleId } = useParams(); // Get scheduleId from URL
  const [enrollments, setEnrollments] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchFilteredRequests = async () => {
      try {
        // Fetch schedule details for training type and role_id criteria
        const { data: schedule } = await axios.get(
          `/api/schedules/${scheduleId}`
        );

        // Fetch requests and filter based on the criteria
        const { data: requests } = await axios.get("/api/requests");
        const filteredRequests = requests
          .filter((request) =>
            request.details.some(
              (detail) =>
                detail.training_type === schedule.training_type &&
                detail.enroll_status === "Pending" &&
                detail.role_id.includes(schedule.role_id)
            )
          )
          .sort((a, b) => new Date(a.request_date) - new Date(b.request_date)); // Sort by oldest request date

        setEnrollments(filteredRequests);
      } catch (error) {
        setErrorMessage("Error fetching enrollments: " + error.message);
      }
    };

    fetchFilteredRequests();
  }, [scheduleId]);

  return (
    <div>
      <h2>Enrollments for Schedule</h2>
      {errorMessage && <div className="error">{errorMessage}</div>}
      <table>
        <thead>
          <tr>
            <th>Trainee Name</th>
            <th>Request Date</th>
            <th>Role</th>
            <th>Training Type</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {enrollments.map((enrollment) => (
            <tr key={enrollment._id}>
              <td>{enrollment.trainee_id?.name}</td>
              <td>{new Date(enrollment.request_date).toLocaleDateString()}</td>
              <td>{enrollment.role_id?.role_name}</td>
              <td>{enrollment.details.training_type}</td>
              <td>{enrollment.details.enroll_status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EnrollmentList;
