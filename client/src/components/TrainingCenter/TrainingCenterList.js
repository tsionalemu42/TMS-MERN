// // src/components/TrainingCenter/TrainingCenterList.js
// import React from 'react';

// const TrainingCenterList = ({ trainingCenters, setSelectedTrainingCenter }) => {
//     return (
//         <div>
//             <h3>Training Centers</h3>
//             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//                 <thead>
//                     <tr>
//                         <th style={{ border: '1px solid #ccc', padding: '8px' }}>Location Name</th>
//                         <th style={{ border: '1px solid #ccc', padding: '8px' }}>Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {trainingCenters.map((center) => (
//                         <tr key={center._id}>
//                             <td
//                                 style={{ border: '1px solid #ccc', padding: '8px', cursor: 'pointer' }}
//                                 onClick={() => setSelectedTrainingCenter(center)}
//                             >
//                                 {center.locationName}
//                             </td>
//                             <td style={{ border: '1px solid #ccc', padding: '8px' }}>
//                                 <button
//                                     onClick={(e) => {
//                                         e.stopPropagation();
//                                         // Call edit function here
//                                     }}
//                                     style={{ marginRight: '8px', padding: '6px 12px', backgroundColor: '#007BFF', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
//                                 >
//                                     Edit
//                                 </button>
//                                 <button
//                                     onClick={(e) => {
//                                         e.stopPropagation();
//                                         // Call delete function here
//                                     }}
//                                     style={{ padding: '6px 12px', backgroundColor: '#DC3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
//                                 >
//                                     Delete
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default TrainingCenterList;

import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const TrainingCenterList = ({ trainingCenters, setSelectedTrainingCenter, onEditClick, onRefresh }) => {
  return (
    <div>
      <h3>Training Centers</h3>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ width: "70%", border: "1px solid #ccc", padding: "8px" }}>Location Name</th>
            <th style={{ width: "30%", border: "1px solid #ccc", padding: "8px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {trainingCenters.map((center) => (
            <tr key={center._id}>
              <td
                style={{
                  border: "1px solid #ccc",
                  padding: "8px",
                  cursor: "pointer",
                }}
                onClick={() => setSelectedTrainingCenter(center)}
              >
                {center.locationName}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                <FaEdit
                  className="text-primary me-3"
                  style={{ cursor: "pointer" }}
                  title="Edit Training Center"
                  onClick={() => onEditClick(center)}
                />
                <FaTrash
                  className="text-danger"
                  style={{ cursor: "pointer" }}
                  title="Delete Training Center"
                  onClick={() => {
                    if (window.confirm("Are you sure you want to delete this training center?")) {
                      onRefresh(center._id);
                    }
                  }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TrainingCenterList;
