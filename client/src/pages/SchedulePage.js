import React, { useEffect, useState } from "react";
import axios from "axios";
//import AddSchedule from "../components/Schedule/AddSchedule";
import UpdateSchedule from "../components/Schedule/UpdateSchedule";
import ScheduleList from "../components/Schedule/ScheduleList";

const SchedulePage = () => {
  const [schedules, setSchedules] = useState([]);
  const [currentSchedule, setCurrentSchedule] = useState(null);
  // const [showAddModal, setShowAddModal] = useState(false); // Modal state for adding schedule
  const [showUpdateModal, setShowUpdateModal] = useState(false); // Modal state for updating schedule

  // Fetch schedules on mount
  useEffect(() => {
    fetchSchedules();
  }, []);

  // Fetch schedules from API
  const fetchSchedules = async () => {
    try {
      const response = await axios.get("/api/schedules");
      setSchedules(response.data);
    } catch (error) {
      console.error("Error fetching schedules:", error);
    }
  };

  //   const handleAdd = (newSchedule) => {
  //   setSchedules((prevSchedules) => [...prevSchedules, newSchedule]); // Update list without refreshing
  //   setShowAddModal(false);
  // };
  // const handleAdd = async () => {
  //   await fetchSchedules();
  //   setShowAddModal(false); // Close modal
  // };
  
  // Handle updating an existing schedule
  const handleUpdate = () => {
    fetchSchedules(); // Refresh the schedules after updating
    setShowUpdateModal(false); // Close the modal
  };

  // Handle deleting a schedule
  const handleDelete = () => {
    fetchSchedules(); // Refresh the schedules after deleting
  };

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card">
                {/* <div className="card-header d-flex justify-content-between align-items-center">
                  <h4 className="card-title" align="center">
                    Schedule Registration
                  </h4>
                  <button
                    className="btn btn-primary"
                    onClick={() => setShowAddModal(true)} // Show Add Schedule modal
                  >
                    Add Schedule
                  </button>
                </div> */}
                <div className="card-body">
                  {/* Show AddSchedule modal when showAddModal is true */}
                  {/* {showAddModal && (
                    <AddSchedule
                      onAdd={handleAdd}
                      onClose={() => setShowAddModal(false)}
                    />
                  )} */}
                  {/* Show UpdateSchedule modal when currentSchedule is selected */}
                  {currentSchedule && showUpdateModal && (
                    <UpdateSchedule
                      currentSchedule={currentSchedule}
                      onUpdate={handleUpdate}
                      setCurrentSchedule={setCurrentSchedule}
                    />
                  )}
                  {/* List of schedules */}
                  <ScheduleList
                    schedules={schedules}
                    setSchedules={setSchedules} // Pass down to keep everything in sync
                    onEditClick={(schedule) => {
                      setCurrentSchedule(schedule);
                      setShowUpdateModal(true); // Show the update modal
                    }}
                    onDelete={handleDelete}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SchedulePage;

