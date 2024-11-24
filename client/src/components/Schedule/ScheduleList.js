// ScheduleList.js
import React from "react";
import { useNavigate } from "react-router-dom";

const ScheduleList = ({ schedules }) => {
  const navigate = useNavigate();

  // const handleScheduleClick = (schedule) => {
  //   navigate(`/enrollments/${schedule._id}`);
  // };

  return (
    <div>
      <h3>All Schedules</h3>
      <table>
        <thead>
          <tr>
            <th>Schedule Name</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {schedules.map((schedule) => (
            <tr key={schedule._id}>
              {/* <td onClick={() => handleScheduleClick(schedule)}> */}
              <td>{schedule.schedule_name}</td>
              <td>{schedule.start_date}</td>
              <td>{schedule.end_date}</td>
              <td>{schedule.schedule_status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ScheduleList;
