import React, { useEffect, useState } from "react";
import axios from "axios";

const EnrollmentForm = ({ scheduleId }) => {
  const [schedule, setSchedule] = useState(null);
  const [trainees, setTrainees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchScheduleAndTrainees = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch schedule details
        const scheduleResponse = await axios.get(`/api/schedules/${scheduleId}`);
        setSchedule(scheduleResponse.data);

        // Fetch filtered trainees
        const traineesResponse = await axios.get(`/api/requests/filtered-trainees?scheduleId=${scheduleId}`);
        setTrainees(traineesResponse.data);
      } catch (error) {
        setError("Error fetching schedule or trainees. Please try again later.");
        console.error("Error fetching schedule or trainees:", error.response?.data || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchScheduleAndTrainees();
  }, [scheduleId]);

  const handleEnroll = async (traineeId) => {
    try {
      // Enroll trainee by calling the enrollment endpoint
      await axios.post(`/api/enrollments`, {
        trainee_id: traineeId,
        schedule_id: scheduleId,
      });

      // Update UI to reflect changes
      setTrainees((prevTrainees) =>
        prevTrainees.map((trainee) =>
          trainee._id === traineeId
            ? { ...trainee, enroll_status: "Enrolled" }
            : trainee
        )
      );
    } catch (error) {
      setError("Error enrolling trainee. Please try again later.");
      console.error("Error enrolling trainee:", error.response?.data || error.message);
    }
  };

  if (loading) {
    return <p>Loading schedule and trainees...</p>;
  }

  return (
    <div>
      <h2>
        Enrollment for Schedule: {schedule?.schedule_name || "Loading..."}
      </h2>
      {schedule && (
        <div>
          <p>
            <strong>Schedule Dates:</strong> {schedule.start_date} - {schedule.end_date}
          </p>
          <p>
            <strong>Training Type:</strong> {schedule.training_type}
          </p>
          <p>
            <strong>Schedule Status:</strong> {schedule.schedule_status}
          </p>
        </div>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <h3>Eligible Trainees</h3>
      {trainees.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Enroll Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {trainees.map((trainee) => (
              <tr key={trainee._id}>
                <td>{`${trainee.first_name.en} ${trainee.last_name.en}`}</td>
                <td>{trainee.phone}</td>
                <td>{trainee.enroll_status}</td>
                <td>
                  {trainee.enroll_status === "Pending" && (
                    <button onClick={() => handleEnroll(trainee._id)}>
                      Enroll
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No eligible trainees found.</p>
      )}
    </div>
  );
};

export default EnrollmentForm;
