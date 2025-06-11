import React, { useState, useEffect } from "react";
import axios from "axios";

const ScheduleStartCompleted = ({ onScheduleSelect }) => {
  const [schedules, setSchedules] = useState([]);
  const [selectedSchedule, setSelectedSchedule] = useState(null);

  useEffect(() => {
    const fetchSchedules = async () => {
      try {
        // Adjust the endpoint to match the controller's route
        const response = await axios.get("/api/schedules/start-complete");
        setSchedules(response.data);
      } catch (error) {
        console.error("Error fetching schedules:", error);
      }
    };

    fetchSchedules();
  }, []);

  const handleScheduleChange = (event) => {
    const scheduleId = event.target.value;
    const schedule = schedules.find((s) => s._id === scheduleId);
    if (schedule) {
      setSelectedSchedule(schedule);
      onScheduleSelect(schedule); // Pass the full schedule object to the parent component
    }
  };

  return (
    <div className="container p-2">
      <div className="d-flex align-items-center mb-2">
        <label htmlFor="schedule-select" className="mr-2 mb-0">
          Select Schedule:
        </label>
        <select
          id="schedule-select"
          className="form-select form-select-sm"
          style={{ maxWidth: "250px" }}
          onChange={handleScheduleChange}
          value={selectedSchedule?._id || ""}
          aria-label="Select a Schedule"
        >
          <option value="">Select a Schedule</option>
          {schedules.map((schedule) => (
            <option key={schedule._id} value={schedule._id}>
              {schedule.schedule_name}
            </option>
          ))}
        </select>
      </div>

      {selectedSchedule && (
        <div className="card border-primary shadow-sm">
          <div className="card-body p-2">
            <div className="row">
              <div className="col-4">
                <div>
                  <strong>Schedule Name:</strong>{" "}
                  {selectedSchedule.schedule_name}
                </div>
                <div>
                  <strong>Start Date (EC):</strong>{" "}
                  {selectedSchedule.start_date_ec}
                </div>
                <div>
                  <strong>End Date (EC):</strong> {selectedSchedule.end_date_ec}
                </div>
                <div>
                  <strong>Start Date (GC):</strong>{" "}
                  {new Date(selectedSchedule.start_date_gc).toLocaleDateString(
                    "en-US"
                  )}
                </div>
                <div>
                  <strong>End Date (GC):</strong>{" "}
                  {new Date(selectedSchedule.end_date_gc).toLocaleDateString(
                    "en-US"
                  )}
                </div>
              </div>

              <div className="col-4">
                <div>
                  <strong>Status:</strong> {selectedSchedule.schedule_status}
                </div>
                <div>
                  <strong>Role:</strong>{" "}
                  {selectedSchedule.role_id?.role_name.en || "N/A"}
                </div>
                <div>
                  <strong>Type:</strong> {selectedSchedule.training_type}
                </div>
              </div>

              <div className="col-4">
                <div>
                  <strong>Room:</strong>{" "}
                  {selectedSchedule.room_id?.roomNumber || "N/A"}
                </div>
                <div>
                  <strong>Trainer(s):</strong>{" "}
                  {selectedSchedule.trainer_id
                    ?.map((trainer) => trainer.first_name.en)
                    .join(", ") || "N/A"}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleStartCompleted;
