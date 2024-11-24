import React, { useEffect, useState } from "react";
import axios from "axios";

const EnrollmentForm = ({ scheduleId }) => {
  const [eligibleTrainees, setEligibleTrainees] = useState([]);
  const [selectedTrainees, setSelectedTrainees] = useState([]);
  const [error, setError] = useState(null);

  // Fetch eligible trainees when the component mounts or when scheduleId changes
  useEffect(() => {
    const fetchEligibleTrainees = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/enrollments/${scheduleId}/eligible-trainees`
        );
        setEligibleTrainees(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching eligible trainees:", err);
        setError(
          err.response?.data?.message || "Failed to fetch eligible trainees"
        );
      }
    };

    if (scheduleId) {
      fetchEligibleTrainees();
    }
  }, [scheduleId]);

  // Handle selection of trainees (checkbox)
  const handleCheckboxChange = (trainee) => {
    setSelectedTrainees((prevSelected) =>
      prevSelected.some((item) => item.trainee_id === trainee.trainee_id)
        ? prevSelected.filter((item) => item.trainee_id !== trainee.trainee_id)
        : [...prevSelected, trainee]
    );
  };

  // Handle form submission (Enroll selected trainees)
  // const handleEnroll = async (e) => {
  //   e.preventDefault();
  //   if (selectedTrainees.length === 0) {
  //     setError("Please select at least one trainee to enroll.");
  //     return;
  //   }

  //   const payload = {
  //     schedule_id: scheduleId,
  //     request_id: selectedTrainees.map((t) => t.request_id), // Extract request IDs
  //     trainees: selectedTrainees.map((t) => t.trainee_id), // Extract trainee IDs
  //   };

  //   try {
  //     console.log("Submitting data:", payload);
  //     const response = await axios.post(
  //       `http://localhost:5000/api/enrollments`,
  //       payload
  //     );
  //     console.log("Enrollment successful:", response.data);
  //     setError(null);
  //     alert("Trainees enrolled successfully!");
  //     setSelectedTrainees([]);
  //   } catch (err) {
  //     console.error("Error during enrollment:", err);
  //     setError(err.response?.data?.message || "Enrollment failed");
  //   }
  // };

  const handleEnroll = async (e) => {
    e.preventDefault();
    if (selectedTrainees.length === 0) {
      setError("Please select at least one trainee to enroll.");
      return;
    }

    const payload = {
      schedule_id: scheduleId,
      request_id: selectedTrainees.map((t) => t.request_id),
      trainees: selectedTrainees.map((t) => t.trainee_id),
    };

    try {
      const response = await axios.post(
        `http://localhost:5000/api/enrollments`,
        payload
      );
      console.log("Enrollment successful:", response.data);
      setError(null);
      alert(response.data.message);
      setSelectedTrainees([]);
    } catch (err) {
      console.error("Error during enrollment:", err);
      setError(err.response?.data?.message || "Enrollment failed");
    }
  };

  return (
    <div>
      <h2>Enroll Trainees</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleEnroll}>
        <div>
          {eligibleTrainees.length > 0 ? (
            eligibleTrainees.map((trainee) => (
              <div key={trainee.trainee_id}>
                <input
                  type="checkbox"
                  id={`trainee-${trainee.trainee_id}`}
                  value={trainee.trainee_id}
                  onChange={() => handleCheckboxChange(trainee)}
                  checked={selectedTrainees.some(
                    (item) => item.trainee_id === trainee.trainee_id
                  )}
                />
                <label htmlFor={`trainee-${trainee.trainee_id}`}>
                  {trainee.full_name} - {trainee.phone}
                </label>
              </div>
            ))
          ) : (
            <p>No eligible trainees found.</p>
          )}
        </div>
        <button type="submit">Enroll</button>
      </form>
    </div>
  );
};

export default EnrollmentForm;
