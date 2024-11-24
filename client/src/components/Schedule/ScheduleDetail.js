import React, { useState, useEffect } from "react";
import axios from "axios";

const ScheduleDetail = ({ setScheduleId }) => {
  const [schedules, setSchedules] = useState([]);
  const [selectedSchedule, setSelectedSchedule] = useState(null);

  useEffect(() => {
    const fetchSchedules = async () => {
      try {
        const response = await axios.get("/api/schedules/filtered/ready");
        setSchedules(response.data);
      } catch (error) {
        console.error("Error fetching schedules:", error);
      }
    };

    fetchSchedules();
  }, []);

  const handleScheduleChange = (event) => {
    const scheduleId = event.target.value;
    setScheduleId(scheduleId); // Update the parent component's state
    const schedule = schedules.find((s) => s._id === scheduleId);
    setSelectedSchedule(schedule);
  };

  return (
    <div style={styles.container}>
      <h2>Schedule Details</h2>
      {/* Dropdown */}
      <select onChange={handleScheduleChange} style={styles.dropdown}>
        <option value="">Select a Schedule</option>
        {schedules.map((schedule) => (
          <option key={schedule._id} value={schedule._id}>
            {schedule.schedule_name}
          </option>
        ))}
      </select>

      {/* Schedule Details */}
      {selectedSchedule && (
        <div style={styles.details}>
          <h3>{selectedSchedule.schedule_name}</h3>
          <div style={styles.grid}>
            <div style={styles.item}>
              <strong>Start Date:</strong>{" "}
              {new Date(selectedSchedule.start_date).toLocaleDateString()}
            </div>
            <div style={styles.item}>
              <strong>End Date:</strong>{" "}
              {new Date(selectedSchedule.end_date).toLocaleDateString()}
            </div>
            <div style={styles.item}>
              <strong>Status:</strong> {selectedSchedule.schedule_status}
            </div>
            <div style={styles.item}>
              <strong>Role:</strong> {selectedSchedule.role_id?.name || "N/A"}
            </div>
            <div style={styles.item}>
              <strong>Training Type:</strong> {selectedSchedule.training_type}
            </div>
            <div style={styles.item}>
              <strong>Room:</strong> {selectedSchedule.room_id?.name || "N/A"}
            </div>
            <div style={styles.item}>
              <strong>Trainer(s):</strong>{" "}
              {selectedSchedule.trainer_id
                ?.map((trainer) => trainer.name)
                .join(", ") || "N/A"}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    margin: "20px",
    fontFamily: "Arial, sans-serif",
  },
  dropdown: {
    width: "100%",
    padding: "10px",
    marginBottom: "20px",
    fontSize: "16px",
  },
  details: {
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    backgroundColor: "#f9f9f9",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)", // Three equal-width columns
    gap: "10px", // Small size gap between items
  },
  item: {
    padding: "5px",
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    borderRadius: "5px",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.1)", // Optional shadow for a polished look
  },
};

export default ScheduleDetail;
