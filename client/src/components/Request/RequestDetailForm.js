// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Modal from "react-modal";
// import TraineeScheduleHistory from "../Trainee/TraineeScheduleHistory";
// import TraineePage from "../../pages/TraineePage";

// const useRoles = () => {
//   const [roles, setRoles] = useState([]);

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
//   }, []);

//   return roles;
// };

// const RequestDetailForm = ({
//   detail,
//   onChange,
//   onRemove,
//   orgId,
//   requestFormStatus,
// }) => {
//   const roles = useRoles();
//   const [phone, setPhone] = useState("");
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [traineeData, setTraineeData] = useState(null);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [showTraineePage, setShowTraineePage] = useState(false);

//   useEffect(() => {
//     if (!detail.enroll_status) {
//       onChange({ ...detail, enroll_status: "Pending" });
//     }
//   }, [detail, onChange]);

//   const enforcePhoneFormat = (value) => {
//     return value.startsWith("+251") ? value : `+251${value.replace(/^0/, "")}`;
//   };

//   const fetchTrainee = async (formattedPhone) => {
//     try {
//       const response = await axios.get(`/api/trainees/phone/${formattedPhone}`);
//       if (response.data?.trainee) {
//         const { fullName, trainee_id, isAvailable } = response.data.trainee;
//         setTraineeData({ fullName, isAvailable });
//         setErrorMessage("");
//         setShowTraineePage(false);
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
//     const updatedDetail = { ...detail, [field]: value };
//     onChange(updatedDetail);
//   };

//   const handleTabPress = (e) => {
//     if (e.key === "Tab" && phone) {
//       e.preventDefault();
//       const formattedPhone = enforcePhoneFormat(phone);
//       setPhone(formattedPhone);
//       setIsModalOpen(true);
//       fetchTrainee(formattedPhone);
//     }
//   };

//   const handleSubmitNewTrainee = () => {
//     console.log("Submitting form with values:", { phone, orgId });
//     if (!requestFormStatus) {
//       alert("Please fulfill RequestForm requirements first.");
//       return;
//     }

//     if (!phone || !orgId) {
//       setErrorMessage(
//         "Phone, organization ID, and responsibility are required fields."
//       );
//       return;
//     }

//     setShowTraineePage(false);
//     setIsModalOpen(false);
//   };

//   return (
//     <div
//       style={{
//         border: "1px solid #ddd",
//         borderRadius: "8px",
//         padding: "15px",
//         marginBottom: "15px",
//         backgroundColor: "#f0f4f8",
//       }}
//     >
//       <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
//         {/* Phone Input */}
//         <div style={{ flex: "1", maxWidth: "150px" }}>
//           <label style={{ fontSize: "14px", fontWeight: "bold" }}>Phone:</label>
//           <input
//             type="text"
//             placeholder="Phone"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//             onKeyDown={handleTabPress}
//             style={{
//               width: "100%",
//               padding: "6px",
//               borderRadius: "4px",
//               border: "1px solid #ccc",
//               marginTop: "5px",
//               fontSize: "13px",
//             }}
//           />
//         </div>

//         {/* Name Display */}
//         <div style={{ flex: "1", maxWidth: "200px" }}>
//           <label style={{ fontSize: "14px", fontWeight: "bold" }}>Name:</label>
//           <input
//             type="text"
//             value={traineeData?.fullName || ""}
//             readOnly
//             style={{
//               width: "100%",
//               padding: "6px",
//               borderRadius: "4px",
//               border: "1px solid #ccc",
//               marginTop: "5px",
//               fontSize: "13px",
//               backgroundColor: "#f1f1f1",
//             }}
//           />
//         </div>

//         {/* Role Selection */}
//         <div style={{ flex: "1", maxWidth: "200px" }}>
//           <label style={{ fontSize: "14px", fontWeight: "bold" }}>Role:</label>
//           <select
//             value={detail.role_id}
//             onChange={(e) => handleFieldChange("role_id", [e.target.value])}
//             required
//             style={{
//               width: "100%",
//               padding: "6px",
//               borderRadius: "4px",
//               border: "1px solid #ccc",
//               marginTop: "5px",
//               fontSize: "13px",
//             }}
//           >
//             <option value="">Role</option>
//             {roles.map((role) => (
//               <option key={role._id} value={role._id}>
//                 {role.role_name}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Training Type */}
//         <div style={{ flex: "1", maxWidth: "150px" }}>
//           <label style={{ fontSize: "14px", fontWeight: "bold" }}>
//             Training:
//           </label>
//           <select
//             value={detail.training_type}
//             onChange={(e) => handleFieldChange("training_type", e.target.value)}
//             required
//             style={{
//               width: "100%",
//               padding: "6px",
//               borderRadius: "4px",
//               border: "1px solid #ccc",
//               marginTop: "5px",
//               fontSize: "13px",
//             }}
//           >
//             <option value="">Type</option>
//             <option value="New">New</option>
//             <option value="Refreshment">Refreshment</option>
//           </select>
//         </div>

//         {/* Remove Button */}
//         <div style={{ display: "flex", alignItems: "flex-end" }}>
//           <button
//             type="button"
//             onClick={onRemove}
//             style={{
//               backgroundColor: "#ff4d4d",
//               color: "#fff",
//               border: "none",
//               borderRadius: "4px",
//               padding: "6px 12px",
//               fontSize: "13px",
//               cursor: "pointer",
//             }}
//           >
//             Remove
//           </button>
//         </div>
//       </div>

//       {/* Modal for Trainee Information */}
//       <Modal
//         isOpen={isModalOpen}
//         onRequestClose={() => setIsModalOpen(false)}
//         contentLabel="Trainee Details"
//         style={{
//           content: {
//             width: "80%",
//             maxHeight: "90vh",
//             margin: "auto",
//             padding: "20px",
//             borderRadius: "12px",
//             boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
//           },
//           overlay: {
//             backgroundColor: "rgba(0, 0, 0, 0.5)",
//           },
//         }}
//       >
//         <button
//           onClick={() => setIsModalOpen(false)}
//           style={{
//             marginBottom: "15px",
//             backgroundColor: "#007bff",
//             color: "#fff",
//             padding: "6px 12px",
//             border: "none",
//             borderRadius: "4px",
//           }}
//         >
//           Close
//         </button>
//         {showTraineePage ? (
//           <TraineePage
//             phone={phone}
//             org_id={orgId}
//             onSubmit={handleSubmitNewTrainee}
//           />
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
import Modal from "react-modal";
import TraineeScheduleHistory from "../Trainee/TraineeScheduleHistory";
import TraineePage from "../../pages/TraineePage";

const useRoles = () => {
  const [roles, setRoles] = useState([]);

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
  }, []);

  return roles;
};

const RequestDetailForm = ({
  detail,
  onChange,
  onRemove,
  orgId,
  requestFormStatus,
}) => {
  const roles = useRoles();
  const [phone, setPhone] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [traineeData, setTraineeData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [showTraineePage, setShowTraineePage] = useState(false);

  useEffect(() => {
    if (!detail.enroll_status) {
      onChange({ ...detail, enroll_status: "Pending" });
    }
  }, [detail, onChange]);

  const enforcePhoneFormat = (value) => {
    return value.startsWith("+251") ? value : `+251${value.replace(/^0/, "")}`;
  };

  const fetchTrainee = async (formattedPhone) => {
    try {
      const response = await axios.get(`/api/trainees/phone/${formattedPhone}`);
      if (response.data?.trainee) {
        const { fullName, trainee_id, isAvailable } = response.data.trainee;
        setTraineeData({ fullName, isAvailable });
        setErrorMessage("");
        setShowTraineePage(false);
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
    const updatedDetail = { ...detail, [field]: value };
    onChange(updatedDetail);
  };

  const handleTabPress = (e) => {
    if (e.key === "Tab" && phone) {
      e.preventDefault();
      const formattedPhone = enforcePhoneFormat(phone);
      setPhone(formattedPhone);
      setIsModalOpen(true);
      fetchTrainee(formattedPhone);
    }
  };

  const handleSubmitNewTrainee = () => {
    console.log("Submitting form with values:", { phone, orgId });
    if (!requestFormStatus) {
      alert("Please fulfill RequestForm requirements first.");
      return;
    }

    if (!phone || !orgId) {
      setErrorMessage(
        "Phone, organization ID, and responsibility are required fields."
      );
      return;
    }

    setShowTraineePage(false);
    setIsModalOpen(false);
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        marginBottom: "15px",
        backgroundColor: "#f0f4f8",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {/* Phone Input */}
        <div style={{ flex: "1", maxWidth: "150px" }}>
          <label style={{ fontSize: "14px", fontWeight: "bold" }}>Phone:</label>
          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onKeyDown={handleTabPress}
            style={{
              width: "100%",
              padding: "6px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginTop: "5px",
              fontSize: "13px",
            }}
          />
        </div>

        {/* Name Display */}
        <div style={{ flex: "1", maxWidth: "200px" }}>
          <label style={{ fontSize: "14px", fontWeight: "bold" }}>Name:</label>
          <input
            type="text"
            value={traineeData?.fullName || ""}
            readOnly
            style={{
              width: "100%",
              padding: "6px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginTop: "5px",
              fontSize: "13px",
              backgroundColor: "#f1f1f1",
            }}
          />
        </div>

        {/* Role Selection */}
        <div style={{ flex: "1", maxWidth: "200px" }}>
          <label style={{ fontSize: "14px", fontWeight: "bold" }}>Role:</label>
          <select
            value={detail.role_id}
            onChange={(e) => handleFieldChange("role_id", [e.target.value])}
            required
            style={{
              width: "100%",
              padding: "6px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginTop: "5px",
              fontSize: "13px",
            }}
          >
            <option value="">Role</option>
            {roles.map((role) => (
              <option key={role._id} value={role._id}>
                {role.role_name}
              </option>
            ))}
          </select>
        </div>

        {/* Training Type */}
        <div style={{ flex: "1", maxWidth: "150px" }}>
          <label style={{ fontSize: "14px", fontWeight: "bold" }}>
            Training:
          </label>
          <select
            value={detail.training_type}
            onChange={(e) => handleFieldChange("training_type", e.target.value)}
            required
            style={{
              width: "100%",
              padding: "6px",
              borderRadius: "4px",
              border: "1px solid #ccc",
              marginTop: "5px",
              fontSize: "13px",
            }}
          >
            <option value="">Type</option>
            <option value="New">New</option>
            <option value="Refreshment">Refreshment</option>
          </select>
        </div>

        {/* Remove Button */}
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <button
            type="button"
            onClick={onRemove}
            style={{
              backgroundColor: "#ff4d4d",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              padding: "6px 12px",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            Remove
          </button>
        </div>
      </div>

      {/* Modal for Trainee Information */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        contentLabel="Trainee Details"
        style={{
          content: {
            width: "80%",
            maxHeight: "90vh",
            margin: "auto",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
          },
          overlay: {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
          },
        }}
      >
        <button
          onClick={() => setIsModalOpen(false)}
          style={{
            marginBottom: "15px",
            backgroundColor: "#007bff",
            color: "#fff",
            padding: "6px 12px",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Close
        </button>
        {showTraineePage ? (
          <TraineePage
            phone={phone}
            org_id={orgId}
            onSubmit={handleSubmitNewTrainee}
          />
        ) : (
          <TraineeScheduleHistory phone={phone} />
        )}
      </Modal>
    </div>
  );
};

export default RequestDetailForm;
