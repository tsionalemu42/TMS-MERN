// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const ScheduleDetail = ({ setScheduleId }) => {
//   const [schedules, setSchedules] = useState([]);
//   const [selectedSchedule, setSelectedSchedule] = useState(null);

//   useEffect(() => {
//     const fetchSchedules = async () => {
//       try {
//         const response = await axios.get("/api/schedules/filtered/ready");
//         setSchedules(response.data);
//       } catch (error) {
//         console.error("Error fetching schedules:", error);
//       }
//     };

//     fetchSchedules();
//   }, []);

//   const handleScheduleChange = (event) => {
//     const scheduleId = event.target.value;
//     setScheduleId(scheduleId); // Update the parent component's state
//     const schedule = schedules.find((s) => s._id === scheduleId);
//     setSelectedSchedule(schedule);
//   };

//   return (
//     <div className="container mt-4">
//       <h6 className="text-center mb-3">Select Schedule</h6>

//       {/* Dropdown with Bottom Spacing */}
//       <select
//         className="form-select form-select-sm mb-4"
//         onChange={handleScheduleChange}
//         aria-label="Select a Schedule"
//       >
//         <option value="">Select a Schedule</option>
//         {schedules.map((schedule) => (
//           <option key={schedule._id} value={schedule._id}>
//             {schedule.schedule_name}
//           </option>
//         ))}
//       </select>

//       {/* Compact Horizontal Schedule Details */}
//       {selectedSchedule && (
//         <div className="card border-primary shadow-sm mb-3">
//           {/* Top Padding for Details */}
//           <div className="card-body p-2">
//             <h6 className="text-primary text-center mb-3">
//               {selectedSchedule.schedule_name}
//             </h6>
//             <div className="row text-center">
//               <div className="col-2">
//                 <strong>Start</strong>
//                 <div>
//                   {new Date(selectedSchedule.start_date).toLocaleDateString()}
//                 </div>
//               </div>
//               <div className="col-2">
//                 <strong>End</strong>
//                 <div>
//                   {new Date(selectedSchedule.end_date).toLocaleDateString()}
//                 </div>
//               </div>
//               <div className="col-1">
//                 <strong>Status</strong>
//                 <div>{selectedSchedule.schedule_status}</div>
//               </div>
//               <div className="col-2">
//                 <strong>Role</strong>
//                 <div>{selectedSchedule.role_id?.role_name || "N/A"}</div>
//               </div>
//               <div className="col-1">
//                 <strong>Type</strong>
//                 <div>{selectedSchedule.training_type}</div>
//               </div>
//               <div className="col-2">
//                 <strong>Room</strong>
//                 <div>{selectedSchedule.room_id?.roomNumber || "N/A"}</div>
//               </div>
//               <div className="col-2">
//                 <strong>Trainer(s)</strong>
//                 <div>
//                   {selectedSchedule.trainer_id
//                     ?.map((trainer) => trainer.first_name.en)
//                     .join(", ") || "N/A"}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ScheduleDetail;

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
    <div className="container p-2">
      {/* Dropdown with Inline Label */}
      <div className="d-flex align-items-center mb-2">
        <label
          htmlFor="schedule-select"
          className="mr-2 mb-0"
          style={{ whiteSpace: "nowrap" }}
        >
          Select Schedule:
        </label>
        <select
          id="schedule-select"
          className="form-select form-select-sm"
          style={{ maxWidth: "250px" }}
          onChange={handleScheduleChange}
          aria-label="Select a Schedule"
        >
          <option value="">Select a Schedule </option>
          {schedules.map((schedule) => (
            <option key={schedule._id} value={schedule._id}>
              {schedule.schedule_name}
            </option>
          ))}
        </select>
      </div>

      {/* Compact Schedule Details */}
      {selectedSchedule && (
        <div className="card border-primary shadow-sm">
          <div className="card-body p-2">
            <div className="row">
              {/* Column 1 */}
              <div className="col-4">
                <div className="d-flex">
                  <strong className="mr-2">Schedule Name: </strong>
                  <span>{selectedSchedule.schedule_name}</span>
                </div>

                <div className="d-flex">
                  <strong className="mr-2">Start Date (EC): </strong>
                  <span>
                    {selectedSchedule.start_date_ec}
                  </span>
                </div>
                <div className="d-flex">
                  <strong className="mr-2">End Date (EC):</strong>
                  <span>
                    {selectedSchedule.end_date_ec}
                  </span>
                </div>


                <div className="d-flex">
                  <strong className="mr-2">Start Date (GC): </strong>
                  <span>
                    {new Date(selectedSchedule.start_date_gc).toLocaleDateString('en-US', {
                      month: "2-digit",
                      day: "2-digit",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="d-flex">
                  <strong className="mr-2">End Date (GC):</strong>
                  <span>
                    {new Date(selectedSchedule.end_date_gc).toLocaleDateString('en-US', {
                      month: "2-digit",
                      day: "2-digit",
                      year: "numeric",
                    })}
                  </span>
                </div>
                
              </div>

              {/* Column 2 */}
              <div className="col-4">
                <div className="d-flex">
                  <strong className="mr-2">Status:</strong>
                  <span>{selectedSchedule.schedule_status}</span>
                </div>
                <div className="d-flex">
                  <strong className="mr-2">Role:</strong>
                  <span>{selectedSchedule.role_id?.role_name || "N/A"}</span>
                </div>
                <div className="d-flex">
                  <strong className="mr-2">Type:</strong>
                  <span>{selectedSchedule.training_type}</span>
                </div>
              </div>

              {/* Column 3 */}
              <div className="col-4">
                <div className="d-flex">
                  <strong className="mr-2">Room:</strong>
                  <span>{selectedSchedule.room_id?.roomNumber || "N/A"}</span>
                </div>
                <div className="d-flex">
                  <strong className="mr-2">Trainer(s):</strong>
                  <span>
                    {selectedSchedule.trainer_id
                      ?.map((trainer) => trainer.first_name.en)
                      .join(", ") || "N/A"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleDetail;
