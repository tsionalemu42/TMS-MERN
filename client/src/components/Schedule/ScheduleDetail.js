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
//                 <div>{new Date(selectedSchedule.start_date).toLocaleDateString()}</div>
//               </div>
//               <div className="col-2">
//                 <strong>End</strong>
//                 <div>{new Date(selectedSchedule.end_date).toLocaleDateString()}</div>
//               </div>
//               <div className="col-2">
//                 <strong>Status</strong>
//                 <div>{selectedSchedule.schedule_status}</div>
//               </div>
//               <div className="col-2">
//                 <strong>Role</strong>
//                 <div>{selectedSchedule.role_id?.name || "N/A"}</div>
//               </div>
//               <div className="col-1">
//                 <strong>Type</strong>
//                 <div>{selectedSchedule.training_type}</div>
//               </div>
//               <div className="col-2">
//                 <strong>Room</strong>
//                 <div>{selectedSchedule.room_id?.name || "N/A"}</div>
//               </div>
//               <div className="col-1">
//                 <strong>Trainer(s)</strong>
//                 <div>
//                   {selectedSchedule.trainer_id
//                     ?.map((trainer) => trainer.name)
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
    <div className="container mt-4">
      <h6 className="text-center mb-3">Select Schedule</h6>

      {/* Dropdown with Bottom Spacing */}
      <select
        className="form-select form-select-sm mb-4"
        onChange={handleScheduleChange}
        aria-label="Select a Schedule"
      >
        <option value="">Select a Schedule</option>
        {schedules.map((schedule) => (
          <option key={schedule._id} value={schedule._id}>
            {schedule.schedule_name}
          </option>
        ))}
      </select>

      {/* Compact Horizontal Schedule Details */}
      {selectedSchedule && (
        <div className="card border-primary shadow-sm mb-3">
          {/* Top Padding for Details */}
          <div className="card-body p-2">
            <h6 className="text-primary text-center mb-3">
              {selectedSchedule.schedule_name}
            </h6>
            <div className="row text-center">
              <div className="col-2">
                <strong>Start</strong>
                <div>{new Date(selectedSchedule.start_date).toLocaleDateString()}</div>
              </div>
              <div className="col-2">
                <strong>End</strong>
                <div>{new Date(selectedSchedule.end_date).toLocaleDateString()}</div>
              </div>
              <div className="col-1">
                <strong>Status</strong>
                <div>{selectedSchedule.schedule_status}</div>
              </div>
              <div className="col-2">
                <strong>Role</strong>
                <div>{selectedSchedule.role_id?.role_name || "N/A"}</div>
              </div>
              <div className="col-1">
                <strong>Type</strong>
                <div>{selectedSchedule.training_type}</div>
              </div>
              <div className="col-2">
                <strong>Room</strong>
                <div>{selectedSchedule.room_id?.roomNumber || "N/A"}</div>
              </div>
              <div className="col-2">
                <strong>Trainer(s)</strong>
                <div>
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

export default ScheduleDetail;
