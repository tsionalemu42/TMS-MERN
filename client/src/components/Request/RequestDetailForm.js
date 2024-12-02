// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import TraineeScheduleHistory from "../Trainee/TraineeScheduleHistory";
// import Modal from "react-modal";
// import TraineePage from "../../pages/TraineePage";

// const RequestDetailForm = ({ detail, onChange, onRemove }) => {
//   const [roles, setRoles] = useState([]);
//   const [phone, setPhone] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [traineeData, setTraineeData] = useState(null);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [showTraineePage, setShowTraineePage] = useState(false);

//   useEffect(() => {
//     const fetchRoles = async () => {
//       try {
//         const response = await axios.get("/api/roles");
//         setRoles(response.data);
//       } catch (error) {
//         console.error("Error fetching roles:", error);
//       }
//     };

//     fetchRoles();

//     if (!detail.enroll_status) {
//       onChange({ ...detail, enroll_status: "Pending" });
//     }
//   }, [detail, onChange]);

//   const fetchTrainee = async (phone) => {
//     try {
//       const response = await axios.get(`/api/trainees/phone/${phone}`);
//       if (response.data && response.data.trainee) {
//         const { fullName, trainee_id, isAvailable } = response.data.trainee;
//         setTraineeData({ fullName, isAvailable });
//         setErrorMessage("");
//         setShowTraineePage(false);

//         // Update the form state with the fetched trainee_id
//         handleFieldChange("trainee_id", trainee_id);
//       } else {
//         setTraineeData(null);
//         setErrorMessage("Trainee not found");
//         setShowTraineePage(true);
//       }
//     } catch (error) {
//       console.error("Error fetching trainee data:", error);
//       setTraineeData(null);
//       setErrorMessage("Failed to fetch trainee data");
//       setShowTraineePage(true);
//     }
//   };

//   const handleFieldChange = (field, value) => {
//     onChange({ ...detail, [field]: value });
//   };

//   const handleTabPress = (e) => {
//     if (e.key === "Tab" && phone) {
//       e.preventDefault();
//       setIsModalOpen(true);
//       fetchTrainee(phone);
//     }
//   };

//   return (
//     <div
//       style={{
//         border: "1px solid #ccc",
//         padding: "10px",
//         marginBottom: "10px",
//         position: "relative",
//       }}
//     >
//       <label>Phone Number:</label>
//       <input
//         type="text"
//         placeholder="Enter Phone Number"
//         value={phone}
//         onChange={(e) => setPhone(e.target.value)}
//         onKeyDown={handleTabPress}
//       />

//       <label>Trainee Name:</label>
//       <input
//         type="text"
//         value={traineeData?.fullName || ""}
//         onChange={(e) => handleFieldChange("trainee_id", e.target.value)} // This is not needed because we will set trainee_id after fetch
//         required
//       />

//       <label>Role:</label>
//       <select
//         value={detail.role_id}
//         onChange={(e) => handleFieldChange("role_id", [e.target.value])}
//         required
//       >
//         <option value="">Select Role</option>
//         {roles.map((role) => (
//           <option key={role._id} value={role._id}>
//             {role.role_name}
//           </option>
//         ))}
//       </select>

//       <label>Training Type:</label>
//       <select
//         value={detail.training_type}
//         onChange={(e) => handleFieldChange("training_type", e.target.value)}
//         required
//       >
//         <option value="">Select Type</option>
//         <option value="New">New</option>
//         <option value="Refreshment">Refreshment</option>
//       </select>

//       <button
//         type="button"
//         onClick={onRemove}
//         style={{
//           marginTop: "10px",
//           backgroundColor: "#ff4d4d",
//           color: "#fff",
//           border: "none",
//           padding: "5px 10px",
//           cursor: "pointer",
//         }}
//       >
//         x
//       </button>

//       <Modal
//         isOpen={isModalOpen}
//         onRequestClose={() => setIsModalOpen(false)}
//         contentLabel="Trainee Schedule History"
//         style={{ content: { width: "80%", margin: "auto" } }}
//       >
//         <button onClick={() => setIsModalOpen(false)}>Close</button>
//         {showTraineePage ? (
//           <TraineePage />
//         ) : (
//           <TraineeScheduleHistory phone={phone} />
//         )}
//       </Modal>
//     </div>
//   );
// };

// export default RequestDetailForm;

import React, { useEffect, useState } from "react";
import axios from "axios";
import TraineeScheduleHistory from "../Trainee/TraineeScheduleHistory";
import Modal from "react-modal";
import TraineePage from "../../pages/TraineePage";

const RequestDetailForm = ({ detail, onChange, onRemove }) => {
  const [roles, setRoles] = useState([]);
  const [phone, setPhone] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [traineeData, setTraineeData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [showTraineePage, setShowTraineePage] = useState(false);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await axios.get("/api/roles");
        setRoles(response.data);
      } catch (error) {
        console.error("Error fetching roles:", error);
      }
    };

    fetchRoles();

    if (!detail.enroll_status) {
      onChange({ ...detail, enroll_status: "Pending" });
    }
  }, [detail, onChange]);

  const fetchTrainee = async (phone) => {
    try {
      const response = await axios.get(`/api/trainees/phone/${phone}`);
      if (response.data && response.data.trainee) {
        const { fullName, trainee_id, isAvailable } = response.data.trainee;
        setTraineeData({ fullName, isAvailable });
        setErrorMessage("");
        setShowTraineePage(false);

        // Update the form state with the fetched trainee_id
        handleFieldChange("trainee_id", trainee_id);
      } else {
        setTraineeData(null);
        setErrorMessage("Trainee not found");
        setShowTraineePage(true);
      }
    } catch (error) {
      console.error("Error fetching trainee data:", error);
      setTraineeData(null);
      setErrorMessage("Failed to fetch trainee data");
      setShowTraineePage(true);
    }
  };

  const handleFieldChange = (field, value) => {
    onChange({ ...detail, [field]: value });
  };

  const handleTabPress = (e) => {
    if (e.key === "Tab" && phone) {
      e.preventDefault();
      setIsModalOpen(true);
      fetchTrainee(phone);
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        <div style={{ flex: "1", minWidth: "200px" }}>
          <label>Phone Number:</label>
          <input
            type="text"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onKeyDown={handleTabPress}
            style={{ width: "100%", padding: "5px", marginTop: "5px" }}
          />
        </div>

        <div style={{ flex: "1", minWidth: "200px" }}>
          <label>Trainee Name:</label>
          <input
            type="text"
            value={traineeData?.fullName || ""}
            onChange={(e) => handleFieldChange("trainee_id", e.target.value)} // This is not needed, as trainee_id will be set after fetch
            required
            style={{ width: "100%", padding: "5px", marginTop: "5px" }}
          />
        </div>

        <div style={{ flex: "1", minWidth: "200px" }}>
          <label>Role:</label>
          <select
            value={detail.role_id}
            onChange={(e) => handleFieldChange("role_id", [e.target.value])}
            required
            style={{ width: "100%", padding: "5px", marginTop: "5px" }}
          >
            <option value="">Select Role</option>
            {roles.map((role) => (
              <option key={role._id} value={role._id}>
                {role.role_name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ flex: "1", minWidth: "200px" }}>
          <label>Training Type:</label>
          <select
            value={detail.training_type}
            onChange={(e) => handleFieldChange("training_type", e.target.value)}
            required
            style={{ width: "100%", padding: "5px", marginTop: "5px" }}
          >
            <option value="">Select Type</option>
            <option value="New">New</option>
            <option value="Refreshment">Refreshment</option>
          </select>
        </div>
        <div
          style={{
            marginTop: "10px",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <button
            type="button"
            onClick={onRemove}
            style={{
              backgroundColor: "#ff4d4d",
              color: "#fff",
              border: "none",

              marginTop: "20px",
              marginBottom: "5px",
              cursor: "pointer",
            }}
          >
            x
          </button>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        contentLabel="Trainee Schedule History"
        style={{
          content: {
            width: "80%",
            margin: "auto",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          },
        }}
      >
        <button
          className="btn btn-secondary"
          onClick={() => setIsModalOpen(false)}
        >
          Close
        </button>
        {showTraineePage ? (
          <TraineePage />
        ) : (
          <TraineeScheduleHistory phone={phone} />
        )}
      </Modal>
    </div>
  );
};

export default RequestDetailForm;
