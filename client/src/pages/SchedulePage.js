import React, { useEffect, useState } from "react";
import axios from "axios";
import AddSchedule from "../components/Schedule/AddSchedule";
import UpdateSchedule from "../components/Schedule/UpdateSchedule";
import ScheduleList from "../components/Schedule/ScheduleList";
//import * as Schedules from '../components/Schedule/AddSchedule'; // Import components for adding, updating, and listing schedules

const SchedulePage = () => {
  const [schedules, setSchedules] = useState([]);
  const [currentSchedule, setCurrentSchedule] = useState(null);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const response = await axios.get("/api/schedules");
      setSchedules(response.data);
    } catch (error) {
      console.error("Error fetching schedules:", error);
    }
  };

  const handleAdd = () => {
    fetchSchedules(); // Refetch the schedules after adding
  };

  const handleUpdate = () => {
    fetchSchedules(); // Refetch the schedules after updating
  };

  const handleDelete = () => {
    fetchSchedules(); // Refetch the schedules after deleting
  };

  return (
    <div>
      <h1 align="center">Schedule Management</h1>

      {/* Add a new schedule */}
      <AddSchedule onAdd={handleAdd} />

      {/* Update a schedule if currentSchedule is selected */}
      {currentSchedule && (
        <UpdateSchedule
          currentSchedule={currentSchedule}
          onUpdate={handleUpdate}
          setCurrentSchedule={setCurrentSchedule}
        />
      )}

      {/* List of schedules */}
      <ScheduleList
        schedules={schedules}
        onEditClick={setCurrentSchedule}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default SchedulePage;
