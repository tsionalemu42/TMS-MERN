import React, { useState, useEffect } from "react";
import axios from "axios";

const UnEnrolledList = ({ scheduleId }) => {
  const [enrolledTrainees, setEnrolledTrainees] = useState([]);
  const [selectedTrainees, setSelectedTrainees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (scheduleId) {
      fetchEnrolledTrainees(scheduleId);
    }
  }, [scheduleId]);

  const fetchEnrolledTrainees = async (scheduleId) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `/api/enrollments/enrolled/${scheduleId}`
      );
      setEnrolledTrainees(response.data);
    } catch (err) {
      console.error("Error fetching enrolled trainees:", err);
      setError("Failed to fetch enrolled trainees. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckboxChange = (traineeId) => {
    setSelectedTrainees((prevSelected) => {
      if (prevSelected.includes(traineeId)) {
        // If the trainee is already selected, remove it
        return prevSelected.filter((id) => id !== traineeId);
      } else {
        // If not, add it to the selected trainees
        return [...prevSelected, traineeId];
      }
    });
  };

  const handleUnEnroll = async () => {
    if (selectedTrainees.length === 0) {
      alert("Please select at least one trainee to unenroll.");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      await axios.post(`/api/enrollments/unenroll`, {
        scheduleId,
        traineeIds: selectedTrainees,
      });
      console.log(scheduleId);
      //console.log(traineeIds);

      fetchEnrolledTrainees(scheduleId);
      setSelectedTrainees([]);
      alert("Trainees unenrolled successfully!");
    } catch (err) {
      console.error("Error unenrolling trainees:", err);
      setError("Failed to unenroll trainees. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Enrolled Trainees</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {enrolledTrainees.map((trainee) => (
          <li key={trainee._id}>
            <label>
              <input
                type="checkbox"
                checked={selectedTrainees.includes(trainee._id)}
                onChange={() => handleCheckboxChange(trainee._id)}
              />
              {trainee.full_name} - {trainee.phone}
            </label>
          </li>
        ))}
      </ul>
      {enrolledTrainees.length === 0 && !loading && (
        <p>No trainees found for this schedule.</p>
      )}
      <button
        onClick={handleUnEnroll}
        disabled={selectedTrainees.length === 0 || loading}
      >
        UnEnroll Selected
      </button>
    </div>
  );
};

export default UnEnrolledList;
