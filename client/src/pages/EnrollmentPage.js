import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const EnrollmentPage = () => {
  const { scheduleId } = useParams();
  const [trainees, setTrainees] = useState([]);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const response = await axios.get(`/api/enrollments/${scheduleId}`);
      setTrainees(response.data);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [scheduleId]);

  return (
    <div>
      <h1>Enrollments</h1>
      {error && <p>Error: {error}</p>}
      <ul>
        {trainees.map((trainee) => (
          <li key={trainee._id}>
            {trainee.first_name} {trainee.last_name} - {trainee.phone}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EnrollmentPage;
