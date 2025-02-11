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

//   {/* Remove Button */}
//   <div style={{ display: "flex", alignItems: "flex-end" }}>
//     <button
//       type="button"
//       onClick={onRemove}
//       style={{
//         backgroundColor: "#ff4d4d",
//         color: "#fff",
//         border: "none",
//         borderRadius: "4px",
//         padding: "6px 12px",
//         fontSize: "13px",
//         cursor: "pointer",
//       }}
//     >
//       Remove
//     </button>
//   </div>
// </div>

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

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Modal, Button, Table, Spinner, Form } from "react-bootstrap";
// import "bootstrap/dist/css/bootstrap.min.css";

// // Custom hook to fetch roles
// const useRoles = () => {
//   const [roles, setRoles] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchRoles = async () => {
//       try {
//         const response = await axios.get("/api/roles");
//         setRoles(response.data);
//       } catch (error) {
//         console.error("Error fetching roles:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchRoles();
//   }, []);
//   return { roles, loading };
// };

// // Helper to display organization name safely.
// // This assumes that trainee.job_detail is an object with an organization_id property.
// const displayOrgName = (trainee) => {
//   if (
//     trainee.job_detail &&
//     trainee.job_detail.organization_id &&
//     trainee.job_detail.organization_id.org_name_eng
//   ) {
//     return trainee.job_detail.organization_id.org_name_eng;
//   }
//   return "N/A";
// };

// const RequestDetailForm = ({ detail, onChange, selectedOrgId }) => {
//   const { roles, loading: rolesLoading } = useRoles();
//   const [fullName, setFullName] = useState("");
//   const [filteredTrainees, setFilteredTrainees] = useState([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [typingTimeout, setTypingTimeout] = useState(null);

//   // State for updating job detail (update modal)
//   const [showUpdateOrgModal, setShowUpdateOrgModal] = useState(false);
//   const [updateOrgData, setUpdateOrgData] = useState({
//     segment: "",
//     org_name_eng: "",
//     org_name_am: "",
//     focal_person_fullname: "",
//     focal_person_phone: "",
//     location: "",
//     responsibility: "",
//     description: "",
//     organization_id: "",
//   });
//   // The trainee for which the job detail is being updated
//   const [currentTraineeForUpdate, setCurrentTraineeForUpdate] = useState(null);
//   const [traineeId, setTraineeId] = useState(null);

//   const [filter, setFilter] = useState({
//     fullName: "",
//     gender: "",
//     phone: "",
//     empId: "",
//     organization: "",
//     responsibility: "",
//   });

//   useEffect(() => {
//     if (!detail.enroll_status) {
//       onChange({ ...detail, enroll_status: "Pending" });
//     }
//   }, [detail, onChange]);

//   const fetchTraineesByName = async (name) => {
//     try {
//       const response = await axios.get(`/api/trainees/name/${name}`);
//       if (response.data.success && Array.isArray(response.data.trainees)) {
//         setFilteredTrainees(response.data.trainees);
//         if (response.data.trainees.length > 0) {
//           setIsModalOpen(true);
//         }
//       } else {
//         setFilteredTrainees([]);
//         setIsModalOpen(false);
//       }
//     } catch (error) {
//       console.error("Error fetching trainees by name:", error);
//       setFilteredTrainees([]);
//       setIsModalOpen(false);
//     }
//   };

//   const [organizations, setOrganizations] = useState([]);

//   useEffect(() => {
//     if (showUpdateOrgModal) {
//       fetchOrganizations();
//     }
//   }, [showUpdateOrgModal]);

//   const fetchOrganizations = async () => {
//     try {
//       const response = await fetch("/api/organizations"); // Adjust your API endpoint if needed
//       const data = await response.json();
//       setOrganizations(data);
//     } catch (error) {
//       console.error("Error fetching organizations:", error);
//     }
//   };

//   const handleNameChange = (e) => {
//     const name = e.target.value;
//     setFullName(name);
//     if (typingTimeout) clearTimeout(typingTimeout);
//     if (name.length > 2) {
//       const newTimeout = setTimeout(() => {
//         fetchTraineesByName(name);
//       }, 500);
//       setTypingTimeout(newTimeout);
//     } else {
//       setFilteredTrainees([]);
//       setIsModalOpen(false);
//     }
//   };

//   // When "Select" is clicked, update the trainee details.
//   // We extract the trainee's organization ID from job_detail (assumed to be an object).
//   const handleTraineeSelect = (trainee) => {
//     const traineeOrgId =
//       trainee.job_detail && trainee.job_detail.organization_id
//         ? trainee.job_detail.organization_id._id || ""
//         : "";
//     // Enforce a match only if an external selectedOrgId is provided.
//     if (selectedOrgId && selectedOrgId.toString() !== traineeOrgId.toString()) {
//       alert("Please update the organization first.");
//       return;
//     }
//     const selectedFullName = `${trainee.first_name?.en || ""} ${
//       trainee.middle_name?.en || ""
//     } ${trainee.last_name?.en || ""}`.trim();

//     onChange({
//       ...detail,
//       trainee_id: trainee._id,
//       phone: trainee.phone,
//       organization_id: traineeOrgId,
//     });
//     setFullName(selectedFullName);
//     setFilteredTrainees([]);
//     setIsModalOpen(false);
//   };

//   // Decide which button to show per row:
//   // Show "Select" if no external selectedOrgId is provided or if it matches the trainee's organization.
//   const getRowButton = (trainee) => {
//     const traineeOrgId =
//       trainee.job_detail && trainee.job_detail.organization_id
//         ? trainee.job_detail.organization_id._id || ""
//         : "";
//     const showSelectButton =
//       !selectedOrgId || selectedOrgId.toString() === traineeOrgId.toString();
//     return showSelectButton ? (
//       <Button variant="success" onClick={() => handleTraineeSelect(trainee)}>
//         Select
//       </Button>
//     ) : (
//       <Button variant="warning" onClick={() => openUpdateOrgModal(trainee)}>
//         Update Job Detail
//       </Button>
//     );
//   };

//   // Opens the Update Organization (Job Detail) modal for a given trainee.
//   // This modal lets the user update the trainee's job detail.
//   const openUpdateOrgModal = (trainee) => {
//     setCurrentTraineeForUpdate(trainee);
//     setTraineeId(trainee._id);
//     // Prefill with existing job detail if available.
//     setUpdateOrgData({
//       segment: "",
//       org_name_eng: "",
//       org_name_am: "",
//       focal_person_fullname: "",
//       focal_person_phone: "",
//       location: "",
//       responsibility: trainee.job_detail?.responsibility || "",
//       description: trainee.job_detail?.description || "",
//       organization_id:
//         trainee.job_detail && trainee.job_detail.organization_id
//           ? trainee.job_detail.organization_id._id || ""
//           : "",
//     });
//     setShowUpdateOrgModal(true);
//   };

//   // Called when the Update Organization (Job Detail) modal form is submitted.
//   const handleUpdateOrgSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (!traineeId) {
//         console.error("Trainee ID is missing!");
//         return;
//       }
//       const response = await axios.post(
//         `http://localhost:3000/api/trainees/${traineeId}/job-details`,
//         updateOrgData
//       );
//       console.log("Job detail updated:", response.data);
//       setShowUpdateOrgModal(false);
//       alert("Job detail updated successfully.");

//       // OPTIONAL: Update the filteredTrainees state with the updated trainee data
//       if (response.data.trainee) {
//         setFilteredTrainees((prev) =>
//           prev.map((t) =>
//             t._id === response.data.trainee._id ? response.data.trainee : t
//           )
//         );
//       }
//     } catch (error) {
//       console.error("Error updating job detail:", error);
//       alert("Failed to update job detail. Please try again.");
//     }
//   };

//   // Filter trainees based on search inputs.
//   const filteredRows = filteredTrainees.filter((trainee) => {
//     const fullNameMatch = (trainee.first_name?.en || "")
//       .toLowerCase()
//       .includes(filter.fullName.toLowerCase());
//     const genderMatch = (trainee.gender?.en || "")
//       .toLowerCase()
//       .includes(filter.gender.toLowerCase());
//     const phoneMatch = (trainee.phone || "")
//       .toLowerCase()
//       .includes(filter.phone.toLowerCase());
//     const empIdMatch = (trainee.emp_id || "")
//       .toLowerCase()
//       .includes(filter.empId.toLowerCase());
//     const orgMatch = (trainee.job_detail?.organization_id?.org_name_eng || "")
//       .toLowerCase()
//       .includes(filter.organization.toLowerCase());
//     return fullNameMatch && genderMatch && phoneMatch && empIdMatch && orgMatch;
//   });

//   return (
//     <div
//       style={{
//         border: "1px solid #ddd",
//         borderRadius: "8px",
//         padding: "15px",
//         backgroundColor: "#f0f4f8",
//         display: "flex",
//         flexWrap: "wrap",
//         gap: "15px",
//         alignItems: "center",
//       }}
//     >
//       {/* Full Name Input */}
//       <div style={{ flex: "1" }}>
//         <label>Full Name:</label>
//         <input
//           type="text"
//           value={fullName}
//           onChange={handleNameChange}
//           placeholder="Enter Full Name"
//           style={{
//             width: "100%",
//             padding: "6px",
//             borderRadius: "4px",
//             border: "1px solid #ccc",
//           }}
//         />
//       </div>

//       {/* Role Dropdown */}
//       <div style={{ flex: "1" }}>
//         <label>Role:</label>
//         {rolesLoading ? (
//           <Spinner animation="border" size="sm" />
//         ) : (
//           <select
//             value={detail.role_id}
//             onChange={(e) => onChange({ ...detail, role_id: e.target.value })}
//             required
//             style={{
//               width: "100%",
//               padding: "6px",
//               borderRadius: "4px",
//               border: "1px solid #ccc",
//             }}
//           >
//             <option value="">Select Role</option>
//             {roles.map((role) => (
//               <option key={role._id} value={role._id}>
//                 {role.role_name}
//               </option>
//             ))}
//           </select>
//         )}
//       </div>

//       {/* Training Type Dropdown */}
//       <div style={{ flex: "1" }}>
//         <label>Training Type:</label>
//         <select
//           value={detail.training_type}
//           onChange={(e) =>
//             onChange({ ...detail, training_type: e.target.value })
//           }
//           required
//           style={{
//             width: "100%",
//             padding: "6px",
//             borderRadius: "4px",
//             border: "1px solid #ccc",
//           }}
//         >
//           <option value="">Select Training Type</option>
//           <option value="New">New</option>
//           <option value="Refreshment">Refreshment</option>
//         </select>
//       </div>

//       {/* Trainee Selection Modal */}
//       <Modal
//         show={isModalOpen}
//         onHide={() => setIsModalOpen(false)}
//         centered
//         size="lg"
//         dialogClassName="modal-90w"
//         aria-labelledby="trainee-selection-modal"
//       >
//         <Modal.Header closeButton>
//           <Modal.Title id="trainee-selection-modal">
//             Select a Trainee
//           </Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Table bordered hover responsive>
//             <thead>
//               <tr>
//                 <th>
//                   Full Name
//                   <input
//                     type="text"
//                     placeholder="Search"
//                     value={filter.fullName}
//                     onChange={(e) =>
//                       setFilter({ ...filter, fullName: e.target.value })
//                     }
//                     style={{ width: "100%" }}
//                   />
//                 </th>
//                 <th>
//                   Gender
//                   <input
//                     type="text"
//                     placeholder="Search"
//                     value={filter.gender}
//                     onChange={(e) =>
//                       setFilter({ ...filter, gender: e.target.value })
//                     }
//                     style={{ width: "100%" }}
//                   />
//                 </th>
//                 <th>
//                   Phone
//                   <input
//                     type="text"
//                     placeholder="Search"
//                     value={filter.phone}
//                     onChange={(e) =>
//                       setFilter({ ...filter, phone: e.target.value })
//                     }
//                     style={{ width: "100%" }}
//                   />
//                 </th>
//                 <th>
//                   Emp ID
//                   <input
//                     type="text"
//                     placeholder="Search"
//                     value={filter.empId}
//                     onChange={(e) =>
//                       setFilter({ ...filter, empId: e.target.value })
//                     }
//                     style={{ width: "100%" }}
//                   />
//                 </th>
//                 <th>
//                   Organization
//                   <input
//                     type="text"
//                     placeholder="Search"
//                     value={filter.organization}
//                     onChange={(e) =>
//                       setFilter({ ...filter, organization: e.target.value })
//                     }
//                     style={{ width: "100%" }}
//                   />
//                 </th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredRows && filteredRows.length > 0 ? (
//                 filteredRows.map((trainee) => {
//                   // Extract the trainee's organization ID from job_detail (object structure)
//                   const traineeOrgId =
//                     trainee.job_detail && trainee.job_detail.organization_id
//                       ? trainee.job_detail.organization_id._id || ""
//                       : "";
//                   // Determine which button to show:
//                   // Show "Select" if no external selectedOrgId is provided or if it matches.
//                   const showSelectButton =
//                     !selectedOrgId ||
//                     selectedOrgId.toString() === traineeOrgId.toString();
//                   return (
//                     <tr key={trainee._id}>
//                       <td>
//                         {trainee.first_name?.en} {trainee.middle_name?.en}{" "}
//                         {trainee.last_name?.en}
//                       </td>
//                       <td>{trainee.gender?.en || "N/A"}</td>
//                       <td>{trainee.phone}</td>
//                       <td>{trainee.emp_id || "N/A"}</td>
//                       <td>{displayOrgName(trainee)}</td>
//                       <td>
//                         {showSelectButton ? (
//                           <Button
//                             variant="success"
//                             onClick={() => handleTraineeSelect(trainee)}
//                           >
//                             Select
//                           </Button>
//                         ) : (
//                           <Button
//                             variant="warning"
//                             onClick={() => openUpdateOrgModal(trainee)}
//                           >
//                             Update Job Detail
//                           </Button>
//                         )}
//                       </td>
//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan="7" style={{ textAlign: "center" }}>
//                     No trainees found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </Table>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
//             Close
//           </Button>
//         </Modal.Footer>
//       </Modal>

//       {/* Update Organization (Job Detail) Modal */}
//       <Modal
//         show={showUpdateOrgModal}
//         onHide={() => setShowUpdateOrgModal(false)}
//         centered
//         size="md"
//         aria-labelledby="update-job-detail-modal"
//       >
//         <Modal.Header closeButton>
//           <Modal.Title id="update-job-detail-modal">
//             Update Job Detail
//           </Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Form onSubmit={handleUpdateOrgSubmit}>
//             {/* Organization Dropdown */}
//             <Form.Group controlId="organizationId">
//               <Form.Label>Organization</Form.Label>
//               <Form.Select
//                 value={updateOrgData.organization_id || ""}
//                 onChange={(e) =>
//                   setUpdateOrgData({
//                     ...updateOrgData,
//                     organization_id: e.target.value,
//                   })
//                 }
//                 required
//               >
//                 <option value="">Select an Organization</option>
//                 {organizations.length > 0 ? (
//                   organizations.map((org) => (
//                     <option key={org._id} value={org._id}>
//                       {org.org_name_eng}
//                     </option>
//                   ))
//                 ) : (
//                   <option disabled>Loading organizations...</option>
//                 )}
//               </Form.Select>
//             </Form.Group>

//             {/* Responsibility Input */}
//             <Form.Group controlId="responsibility">
//               <Form.Label>Responsibility</Form.Label>
//               <Form.Control
//                 type="text"
//                 value={updateOrgData.responsibility}
//                 onChange={(e) =>
//                   setUpdateOrgData({
//                     ...updateOrgData,
//                     responsibility: e.target.value,
//                   })
//                 }
//                 required
//               />
//             </Form.Group>

//             {/* Description Input */}
//             <Form.Group controlId="description">
//               <Form.Label>Description</Form.Label>
//               <Form.Control
//                 type="text"
//                 value={updateOrgData.description}
//                 onChange={(e) =>
//                   setUpdateOrgData({
//                     ...updateOrgData,
//                     description: e.target.value,
//                   })
//                 }
//               />
//             </Form.Group>

//             <Button
//               variant="primary"
//               type="submit"
//               style={{ marginTop: "10px" }}
//             >
//               Update Job Detail
//             </Button>
//           </Form>
//         </Modal.Body>
//       </Modal>
//     </div>
//   );
// };

// export default RequestDetailForm;

import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Modal, Button, Table, Spinner, Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import TraineeForm from "../Trainee/TraineeForm"; // Adjust the import path as needed
import TraineeScheduleHistory from "../Trainee/TraineeScheduleHistory"; // Adjust the import path as needed

// Custom hook to fetch roles
const useRoles = () => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await axios.get("/api/roles");
        setRoles(response.data);
      } catch (error) {
        console.error("Error fetching roles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoles();
  }, []);
  return { roles, loading };
};

// Helper to display organization name safely.
const displayOrgName = (trainee) => {
  if (
    trainee.job_detail &&
    trainee.job_detail.organization_id &&
    trainee.job_detail.organization_id.org_name_eng
  ) {
    return trainee.job_detail.organization_id.org_name_eng;
  }
  return "N/A";
};

const RequestDetailForm = ({ detail, onChange, selectedOrgId }) => {
  const { roles, loading: rolesLoading } = useRoles();
  const [fullName, setFullName] = useState("");
  const [filteredTrainees, setFilteredTrainees] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState(null);

  // State for updating job detail (update modal)
  const [showUpdateOrgModal, setShowUpdateOrgModal] = useState(false);
  const [updateOrgData, setUpdateOrgData] = useState({
    segment: "",
    org_name_eng: "",
    org_name_am: "",
    focal_person_fullname: "",
    focal_person_phone: "",
    location: "",
    responsibility: "",
    description: "",
    organization_id: "",
  });
  const [currentTraineeForUpdate, setCurrentTraineeForUpdate] = useState(null);
  const [traineeId, setTraineeId] = useState(null);

  const [filter, setFilter] = useState({
    fullName: "",
    gender: "",
    phone: "",
    empId: "",
    organization: "",
    responsibility: "",
  });

  // NEW: State for showing/hiding the Create New Trainee modal
  const [showCreateTraineeModal, setShowCreateTraineeModal] = useState(false);
  // NEW: State for showing the Training History modal and saving selected trainee
  const [showTrainingHistoryModal, setShowTrainingHistoryModal] =
    useState(false);
  const [trainingHistoryTrainee, setTrainingHistoryTrainee] = useState(null);

  useEffect(() => {
    if (!detail.enroll_status) {
      onChange({ ...detail, enroll_status: "Pending" });
    }
  }, [detail, onChange]);

  // Always open the modal when a search is triggered (if name length > 2)
  const fetchTraineesByName = async (name) => {
    try {
      const response = await axios.get(`/api/trainees/name/${name}`);
      if (response.data.success && Array.isArray(response.data.trainees)) {
        setFilteredTrainees(response.data.trainees);
      } else {
        setFilteredTrainees([]);
      }
      setIsModalOpen(true);
    } catch (error) {
      console.error("Error fetching trainees by name:", error);
      setFilteredTrainees([]);
      setIsModalOpen(true);
    }
  };

  const [organizations, setOrganizations] = useState([]);
  useEffect(() => {
    if (showUpdateOrgModal) {
      fetchOrganizations();
    }
  }, [showUpdateOrgModal]);

  const fetchOrganizations = async () => {
    try {
      const response = await fetch("/api/organizations");
      const data = await response.json();
      setOrganizations(data);
    } catch (error) {
      console.error("Error fetching organizations:", error);
    }
  };

  const handleNameChange = (e) => {
    const name = e.target.value;
    setFullName(name);
    if (typingTimeout) clearTimeout(typingTimeout);
    if (name.length > 2) {
      const newTimeout = setTimeout(() => {
        fetchTraineesByName(name);
      }, 500);
      setTypingTimeout(newTimeout);
    } else {
      setFilteredTrainees([]);
      setIsModalOpen(false);
    }
  };

  // When "Select" is clicked, update the trainee details.
  const handleTraineeSelect = (trainee) => {
    const traineeOrgId =
      trainee.job_detail && trainee.job_detail.organization_id
        ? trainee.job_detail.organization_id._id || ""
        : "";
    if (selectedOrgId && selectedOrgId.toString() !== traineeOrgId.toString()) {
      alert("Please update the organization first.");
      return;
    }
    const selectedFullName = `${trainee.first_name?.en || ""} ${
      trainee.middle_name?.en || ""
    } ${trainee.last_name?.en || ""}`.trim();

    onChange({
      ...detail,
      trainee_id: trainee._id,
      phone: trainee.phone,
      organization_id: traineeOrgId,
    });
    setFullName(selectedFullName);
    setFilteredTrainees([]);
    setIsModalOpen(false);
  };

  // NEW: Handler for showing training history modal.
  const handleShowTrainingHistory = (trainee) => {
    setTrainingHistoryTrainee(trainee);
    setShowTrainingHistoryModal(true);
  };

  // Decide which button to show per row:
  const getRowButton = (trainee) => {
    const traineeOrgId =
      trainee.job_detail && trainee.job_detail.organization_id
        ? trainee.job_detail.organization_id._id || ""
        : "";
    const showSelectButton =
      !selectedOrgId || selectedOrgId.toString() === traineeOrgId.toString();
    return showSelectButton ? (
      <Button variant="success" onClick={() => handleTraineeSelect(trainee)}>
        Select
      </Button>
    ) : (
      <Button variant="warning" onClick={() => openUpdateOrgModal(trainee)}>
        Update Job Detail
      </Button>
    );
  };

  // Opens the Update Organization (Job Detail) modal for a given trainee.
  const openUpdateOrgModal = (trainee) => {
    setCurrentTraineeForUpdate(trainee);
    setTraineeId(trainee._id);
    setUpdateOrgData({
      segment: "",
      org_name_eng: "",
      org_name_am: "",
      focal_person_fullname: "",
      focal_person_phone: "",
      location: "",
      responsibility: trainee.job_detail?.responsibility || "",
      description: trainee.job_detail?.description || "",
      organization_id:
        trainee.job_detail && trainee.job_detail.organization_id
          ? trainee.job_detail.organization_id._id || ""
          : "",
    });
    setShowUpdateOrgModal(true);
  };

  // Called when the Update Organization (Job Detail) modal form is submitted.
  const handleUpdateOrgSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!traineeId) {
        console.error("Trainee ID is missing!");
        return;
      }
      const response = await axios.post(
        `http://localhost:3000/api/trainees/${traineeId}/job-details`,
        updateOrgData
      );
      console.log("Job detail updated:", response.data);
      setShowUpdateOrgModal(false);
      alert("Job detail updated successfully.");
      if (response.data.trainee) {
        setFilteredTrainees((prev) =>
          prev.map((t) =>
            t._id === response.data.trainee._id ? response.data.trainee : t
          )
        );
      }
    } catch (error) {
      console.error("Error updating job detail:", error);
      alert("Failed to update job detail. Please try again.");
    }
  };

  // Filter trainees based on search inputs.
  const filteredRows = filteredTrainees.filter((trainee) => {
    const fullNameMatch = (trainee.first_name?.en || "")
      .toLowerCase()
      .includes(filter.fullName.toLowerCase());
    const genderMatch = (trainee.gender?.en || "")
      .toLowerCase()
      .includes(filter.gender.toLowerCase());
    const phoneMatch = (trainee.phone || "")
      .toLowerCase()
      .includes(filter.phone.toLowerCase());
    const empIdMatch = (trainee.emp_id || "")
      .toLowerCase()
      .includes(filter.empId.toLowerCase());
    const orgMatch = (trainee.job_detail?.organization_id?.org_name_eng || "")
      .toLowerCase()
      .includes(filter.organization.toLowerCase());
    return fullNameMatch && genderMatch && phoneMatch && empIdMatch && orgMatch;
  });

  // Create a ref for the full name input container.
  const fullNameContainerRef = useRef(null);

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        backgroundColor: "#f0f4f8",
        display: "flex",
        flexWrap: "wrap",
        gap: "15px",
        alignItems: "center",
      }}
    >
      {/* Full Name Input in a relative container */}
      <div
        style={{ flex: "1", position: "relative" }}
        ref={fullNameContainerRef}
      >
        <label>Full Name:</label>
        <input
          type="text"
          value={fullName}
          onChange={handleNameChange}
          placeholder="Enter Full Name"
          style={{
            width: "100%",
            padding: "6px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />

        {/* Inline style for the positioned modal */}
        <style type="text/css">
          {`
            .positioned-modal .modal-dialog {
              position: absolute;
              top: 100%;
              left: 0;
              margin: 0;
            }
          `}
        </style>

        {/* Trainee Selection Modal rendered inside the full name container */}
        <Modal
          show={isModalOpen}
          onHide={() => setIsModalOpen(false)}
          container={fullNameContainerRef.current}
          size="lg"
          dialogClassName="modal-90w positioned-modal"
          aria-labelledby="trainee-selection-modal"
        >
          <Modal.Header closeButton>
            <Modal.Title id="trainee-selection-modal">
              Select a Trainee
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Table bordered hover responsive>
              <thead>
                <tr>
                  <th>
                    Full Name
                    <input
                      type="text"
                      placeholder="Search"
                      value={filter.fullName}
                      onChange={(e) =>
                        setFilter({ ...filter, fullName: e.target.value })
                      }
                      style={{ width: "100%" }}
                    />
                  </th>
                  <th>
                    Gender
                    <input
                      type="text"
                      placeholder="Search"
                      value={filter.gender}
                      onChange={(e) =>
                        setFilter({ ...filter, gender: e.target.value })
                      }
                      style={{ width: "100%" }}
                    />
                  </th>
                  <th>
                    Phone
                    <input
                      type="text"
                      placeholder="Search"
                      value={filter.phone}
                      onChange={(e) =>
                        setFilter({ ...filter, phone: e.target.value })
                      }
                      style={{ width: "100%" }}
                    />
                  </th>
                  <th>
                    Emp ID
                    <input
                      type="text"
                      placeholder="Search"
                      value={filter.empId}
                      onChange={(e) =>
                        setFilter({ ...filter, empId: e.target.value })
                      }
                      style={{ width: "100%" }}
                    />
                  </th>
                  <th>
                    Organization
                    <input
                      type="text"
                      placeholder="Search"
                      value={filter.organization}
                      onChange={(e) =>
                        setFilter({ ...filter, organization: e.target.value })
                      }
                      style={{ width: "100%" }}
                    />
                  </th>
                  <th>Training History</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredRows && filteredRows.length > 0 ? (
                  filteredRows.map((trainee) => {
                    const traineeOrgId =
                      trainee.job_detail && trainee.job_detail.organization_id
                        ? trainee.job_detail.organization_id._id || ""
                        : "";
                    const showSelectButton =
                      !selectedOrgId ||
                      selectedOrgId.toString() === traineeOrgId.toString();
                    return (
                      <tr key={trainee._id}>
                        <td>
                          {trainee.first_name?.en} {trainee.middle_name?.en}{" "}
                          {trainee.last_name?.en}
                        </td>
                        <td>{trainee.gender?.en || "N/A"}</td>
                        <td>{trainee.phone}</td>
                        <td>{trainee.emp_id || "N/A"}</td>
                        <td>{displayOrgName(trainee)}</td>
                        <td>
                          <Button
                            variant="info"
                            size="sm"
                            onClick={() => handleShowTrainingHistory(trainee)}
                          >
                            View History
                          </Button>
                        </td>
                        <td>
                          {showSelectButton ? (
                            <Button
                              variant="success"
                              onClick={() => handleTraineeSelect(trainee)}
                            >
                              Select
                            </Button>
                          ) : (
                            <Button
                              variant="warning"
                              onClick={() => openUpdateOrgModal(trainee)}
                            >
                              Update Job Detail
                            </Button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center" }}>
                      No trainees found.{" "}
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => setShowCreateTraineeModal(true)}
                      >
                        Create New Trainee
                      </Button>
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>

      {/* Role Dropdown */}
      <div style={{ flex: "1" }}>
        <label>Role:</label>
        {rolesLoading ? (
          <Spinner animation="border" size="sm" />
        ) : (
          <select
            value={detail.role_id}
            onChange={(e) => onChange({ ...detail, role_id: e.target.value })}
            required
            style={{
              width: "100%",
              padding: "6px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          >
            <option value="">Select Role</option>
            {roles.map((role) => (
              <option key={role._id} value={role._id}>
                {role.role_name}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Training Type Dropdown */}
      <div style={{ flex: "1" }}>
        <label>Training Type:</label>
        <select
          value={detail.training_type}
          onChange={(e) =>
            onChange({ ...detail, training_type: e.target.value })
          }
          required
          style={{
            width: "100%",
            padding: "6px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        >
          <option value="">Select Training Type</option>
          <option value="New">New</option>
          <option value="Refreshment">Refreshment</option>
        </select>
      </div>

      {/* Update Organization (Job Detail) Modal */}
      <Modal
        show={showUpdateOrgModal}
        onHide={() => setShowUpdateOrgModal(false)}
        centered
        size="md"
        aria-labelledby="update-job-detail-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title id="update-job-detail-modal">
            Update Job Detail
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleUpdateOrgSubmit}>
            <Form.Group controlId="organizationId">
              <Form.Label>Organization</Form.Label>
              <Form.Select
                value={updateOrgData.organization_id || ""}
                onChange={(e) =>
                  setUpdateOrgData({
                    ...updateOrgData,
                    organization_id: e.target.value,
                  })
                }
                required
              >
                <option value="">Select an Organization</option>
                {organizations.length > 0 ? (
                  organizations.map((org) => (
                    <option key={org._id} value={org._id}>
                      {org.org_name_eng}
                    </option>
                  ))
                ) : (
                  <option disabled>Loading organizations...</option>
                )}
              </Form.Select>
            </Form.Group>

            <Form.Group controlId="responsibility">
              <Form.Label>Responsibility</Form.Label>
              <Form.Control
                type="text"
                value={updateOrgData.responsibility}
                onChange={(e) =>
                  setUpdateOrgData({
                    ...updateOrgData,
                    responsibility: e.target.value,
                  })
                }
                required
              />
            </Form.Group>

            <Form.Group controlId="description">
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                value={updateOrgData.description}
                onChange={(e) =>
                  setUpdateOrgData({
                    ...updateOrgData,
                    description: e.target.value,
                  })
                }
              />
            </Form.Group>

            <Button
              variant="primary"
              type="submit"
              style={{ marginTop: "10px" }}
            >
              Update Job Detail
            </Button>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Create New Trainee Modal */}
      <Modal
        show={showCreateTraineeModal}
        onHide={() => setShowCreateTraineeModal(false)}
        centered
        size="md"
        aria-labelledby="create-trainee-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title id="create-trainee-modal">
            Create New Trainee
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <TraineeForm organization_id={selectedOrgId || ""} />
        </Modal.Body>
      </Modal>

      {/* Training History Modal */}
      {/* Training History Modal */}
      <Modal
        show={showTrainingHistoryModal}
        onHide={() => setShowTrainingHistoryModal(false)}
        centered
        size="lg"
        aria-labelledby="training-history-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title id="training-history-modal">
            Training History for{" "}
            {trainingHistoryTrainee
              ? `${trainingHistoryTrainee.first_name?.en} ${trainingHistoryTrainee.last_name?.en}`
              : ""}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <TraineeScheduleHistory
            traineeId={trainingHistoryTrainee ? trainingHistoryTrainee._id : ""}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowTrainingHistoryModal(false)}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default RequestDetailForm;
