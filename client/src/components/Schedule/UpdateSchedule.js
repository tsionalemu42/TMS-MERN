// components/Schedule/UpdateSchedule.js
import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateSchedule = ({ currentSchedule, onUpdate, setCurrentSchedule }) => {
  const [schedule, setSchedule] = useState(currentSchedule);

  useEffect(() => {
    setSchedule(currentSchedule);
  }, [currentSchedule]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSchedule((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Calculate the schedule status based on current date, start date, and end date
    const currentDate = new Date();
    let calculatedScheduleStatus = schedule.schedule_status; // Default to existing status

    if (
      currentDate > new Date(schedule.start_date) &&
      currentDate < new Date(schedule.end_date)
    ) {
      calculatedScheduleStatus = "In Progress"; // If the current date is between start and end date
    } else if (currentDate > new Date(schedule.end_date)) {
      calculatedScheduleStatus = "Completed"; // If the current date is after the end date
    } else if (currentDate < new Date(schedule.start_date)) {
      calculatedScheduleStatus = "Upcoming"; // If the current date is before the start date
    }

    // Update the schedule with the calculated schedule status
    const updatedSchedule = {
      ...schedule,
      schedule_status: calculatedScheduleStatus,
    };

    try {
      await axios.patch(`/api/schedules/${schedule._id}`, updatedSchedule);
      onUpdate(); // Refetch schedules after update
      setCurrentSchedule(null); // Clear the current schedule
    } catch (error) {
      console.error("Error updating schedule:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Update Schedule</h2>
      <div>
        <label>Schedule Name</label>
        <input
          type="text"
          name="schedule_name"
          value={schedule.schedule_name}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Start Date</label>
        <input
          type="date"
          name="start_date"
          value={schedule.start_date}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>End Date</label>
        <input
          type="date"
          name="end_date"
          value={schedule.end_date}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Role</label>
        <select
          name="role_id"
          value={schedule.role_id}
          onChange={handleChange}
          required
        >
          {/* Add options dynamically for roles */}
        </select>
      </div>

      <div>
        <label>Trainers</label>
        <select
          name="trainer_id"
          value={schedule.trainer_id}
          onChange={handleChange}
          required
        >
          {/* Add options dynamically for trainers */}
        </select>
      </div>

      <div>
        <label>Room</label>
        <select
          name="room_id"
          value={schedule.room_id}
          onChange={handleChange}
          required
        >
          {/* Add options dynamically for rooms */}
        </select>
      </div>

      <div>
        <label>Training Type</label>
        <select
          name="training_type"
          value={schedule.training_type}
          onChange={handleChange}
        >
          <option value="New">New</option>
          <option value="Refreshment">Refreshment</option>
        </select>
      </div>

      <div>
        <label>Schedule Status</label>
        <select
          name="schedule_status"
          value={schedule.schedule_status}
          onChange={handleChange}
          disabled
        >
          <option value="Upcoming">Upcoming</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      <button type="submit">Update Schedule</button>
    </form>
  );
};

export default UpdateSchedule;
