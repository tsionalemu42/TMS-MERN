// import React, { useEffect, useState, useRef } from "react";
// import axios from "axios";
// import { Overlay, Button, Table, Spinner, Form, Modal } from "react-bootstrap";
// import "bootstrap/dist/css/bootstrap.min.css";
// import TraineeForm from "../Trainee/TraineeForm";
// import TraineeScheduleHistory from "../Trainee/TraineeScheduleHistory";
// import { FaEdit, FaTrash, FaEye, FaTimes } from "react-icons/fa";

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

// // const displayOrgName = (trainee) => {
// //   if (!trainee) return "N/A";
// //   // Handle both array and object job_detail formats
// //   const jobDetail = Array.isArray(trainee.job_detail)
// //     ? trainee.job_detail[0]
// //     : trainee.job_detail;

// //   if (!jobDetail || !jobDetail.organization_id) return "N/A";

// //   // If organization is already populated (object with org_name_en)
// //   if (
// //     typeof jobDetail.organization_id === "object" &&
// //     jobDetail.organization_id.org_name_en
// //   ) {
// //     return jobDetail.organization_id.org_name_en;
// //     // return "sampleorg";
// //   }

// //   // If we only have the organization ID, we need to fetch the name
// //   // return "N/A"; // We'll improve this below
// //   return jobDetail.organization_id;
// // };

// const displayOrgName = (trainee, organizations = []) => {
//   if (!trainee) return "N/A";

//   // Handle both array and object job_detail formats
//   const jobDetail = Array.isArray(trainee.job_detail)
//     ? trainee.job_detail[0]
//     : trainee.job_detail;

//   if (!jobDetail || !jobDetail.organization_id) return "N/A";

//   // Case 1: Already populated organization object
//   if (typeof jobDetail.organization_id === "object") {
//     return jobDetail.organization_id.org_name_en || "N/A";
//   }

//   // Case 2: Organization ID string - look up in organizations list
//   if (typeof jobDetail.organization_id === "string") {
//     const org = organizations.find((o) => o._id === jobDetail.organization_id);
//     return org?.org_name_en || jobDetail.organization_id; // Fallback to ID if name not found
//   }

//   return "N/A";
// };
// const RequestDetailForm = ({ detail, onChange, onRemove, selectedOrgId }) => {
//   const { roles, loading: rolesLoading } = useRoles();
//   const [fullName, setFullName] = useState("");
//   //const [organizations, setOrganizations] = useState([]);
//   const [filteredTrainees, setFilteredTrainees] = useState([]);
//   const [isOverlayOpen, setIsOverlayOpen] = useState(false);
//   const [typingTimeout, setTypingTimeout] = useState(null);

//   // Modal states
//   const [showUpdateOrgModal, setShowUpdateOrgModal] = useState(false);
//   const [showCreateTraineeModal, setShowCreateTraineeModal] = useState(false);
//   const [showTrainingHistoryModal, setShowTrainingHistoryModal] =
//     useState(false);

//     // And fetch organizations on mount
//     useEffect(() => {
//       const fetchOrgs = async () => {
//         const response = await axios.get('/api/organizations');
//         setOrganizations(response.data);
//       };
//       fetchOrgs();
//     }, []);

//   // Other state values
//   const [updateOrgData, setUpdateOrgData] = useState({
//     segment: "",
//     org_name_en: "",
//     org_name_am: "",
//     focal_person_fullname: "",
//     focal_person_phone: "",
//     location: "",
//     responsibility: "",
//     description: "",
//     organization_id: "",
//   });
//   const [currentTraineeForUpdate, setCurrentTraineeForUpdate] = useState(null);
//   const [traineeId, setTraineeId] = useState(null);
//   // Filter state for multiple columns
//   const [filter, setFilter] = useState({
//     fullName: "",
//     gender: "",
//     phone: "",
//     empId: "",
//     organization: "",
//     responsibility: "",
//   });
//   const [trainingHistoryTrainee, setTrainingHistoryTrainee] = useState(null);

//   // Pre-populate fullName when editing if trainee_id is populated
//   useEffect(() => {
//     if (detail.trainee_id && typeof detail.trainee_id === "object") {
//       const name = `${detail.trainee_id.first_name?.en || ""} ${
//         detail.trainee_id.middle_name?.en || ""
//       } ${detail.trainee_id.last_name?.en || ""}`.trim();
//       setFullName(name);
//     }
//   }, [detail.trainee_id]);

//   useEffect(() => {
//     if (!detail.enroll_status) {
//       onChange({ ...detail, enroll_status: "Pending" });
//     }
//   }, [detail, onChange]);

//   // Fetch trainees by name (server call)
//   const fetchTraineesByName = async (name) => {
//     try {
//       const response = await axios.get(`/api/trainees/name/${name}`);
//       if (response.data.success && Array.isArray(response.data.trainees)) {
//         setFilteredTrainees(response.data.trainees);
//       } else {
//         setFilteredTrainees([]);
//       }
//       setIsOverlayOpen(true);
//     } catch (error) {
//       console.error("Error fetching trainees by name:", error);
//       setFilteredTrainees([]);
//       setIsOverlayOpen(true);
//     }
//   };

//   // Fetch organizations for the update modal.
//   const [organizations, setOrganizations] = useState([]);
//   useEffect(() => {
//     if (showUpdateOrgModal) {
//       fetchOrganizations();
//     }
//   }, [showUpdateOrgModal]);
//   const fetchOrganizations = async () => {
//     try {
//       const response = await fetch("/api/organizations");
//       const data = await response.json();
//       setOrganizations(data);
//     } catch (error) {
//       console.error("Error fetching organizations:", error);
//     }
//   };

//   // Update fullName state and filter.fullName
//   const handleNameChange = (e) => {
//     const name = e.target.value;
//     setFullName(name);
//     setFilter((prev) => ({ ...prev, fullName: name }));
//     if (typingTimeout) clearTimeout(typingTimeout);
//     if (name.length >= 1) {
//       const newTimeout = setTimeout(() => {
//         fetchTraineesByName(name);
//       }, 500);
//       setTypingTimeout(newTimeout);
//     } else {
//       setFilteredTrainees([]);
//       setIsOverlayOpen(false);
//     }
//   };

//   // When "Select" is clicked, update trainee details.
//   const handleTraineeSelect = (trainee) => {
//     const traineeOrgId =
//       trainee.job_detail && trainee.job_detail.organization_id
//         ? trainee.job_detail.organization_id._id || ""
//         : "";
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
//     setIsOverlayOpen(false);
//   };

//   const handleShowTrainingHistory = (trainee) => {
//     setTrainingHistoryTrainee(trainee);
//     setShowTrainingHistoryModal(true);
//   };

//   const openUpdateOrgModal = (trainee) => {
//     setCurrentTraineeForUpdate(trainee);
//     setTraineeId(trainee._id);
//     setUpdateOrgData({
//       segment: "",
//       org_name_en: "",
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

//   // After update, re-fetch trainees to update the overlay.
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
//       // Re-fetch trainees using the current fullName filter to update the overlay.
//       fetchTraineesByName(fullName);
//     } catch (error) {
//       console.error("Error updating job detail:", error);
//       alert("Failed to update job detail. Please try again.");
//     }
//   };

//   // Callback for when a new trainee is created.

//   // const handleNewTraineeCreated = async (newTrainee) => {
//   //   setShowCreateTraineeModal(false);

//   //   try {
//   //     // Fetch updated trainee details to ensure organization data is included
//   //     const response = await fetch(`/api/trainees/${newTrainee._id}`);
//   //     const updatedTrainee = await response.json();

//   //     console.log("Updated Trainee Data:", updatedTrainee);

//   //     setFilteredTrainees((prev) => [updatedTrainee, ...prev]);
//   //   } catch (error) {
//   //     console.error("Error fetching updated trainee:", error);
//   //     setFilteredTrainees((prev) => [newTrainee, ...prev]);
//   //   }
//   // };

//   // const handleNewTraineeCreated = async (newTrainee) => {
//   //   setShowCreateTraineeModal(false);

//   //   try {
//   //     // Fetch the full trainee data with populated organization
//   //     const response = await axios.get(`/api/trainees/${newTrainee._id}`, {
//   //       params: { populate: "job_detail.organization_id" },
//   //     });

//   //     const populatedTrainee = response.data;

//   //     // Update the filtered trainees list
//   //     setFilteredTrainees((prev) => [populatedTrainee, ...prev]);

//   //     // Select the new trainee automatically
//   //     handleTraineeSelect(populatedTrainee);
//   //   } catch (error) {
//   //     console.error("Error fetching trainee details:", error);
//   //     // Fallback to the basic data if fetch fails
//   //     setFilteredTrainees((prev) => [newTrainee, ...prev]);
//   //     handleTraineeSelect(newTrainee);
//   //   }
//   // };

//   const handleNewTraineeCreated = async (newTrainee) => {
//     setShowCreateTraineeModal(false);

//     try {
//       // Force refresh organizations list
//       await fetchOrganizations();

//       // Fetch with deep population
//       const { data } = await axios.get(`/api/trainees/${newTrainee._id}`, {
//         params: {
//           populate: "job_detail.organization_id",
//           fresh: Date.now(), // Bypass cache
//         },
//       });

//       // Process job_detail format
//       const processedTrainee = {
//         ...data,
//         job_detail: Array.isArray(data.job_detail)
//           ? data.job_detail
//           : [data.job_detail].filter(Boolean),
//       };

//       // Update UI state
//       setFilteredTrainees((prev) => [
//         ...prev.filter((t) => t._id !== processedTrainee._id),
//         processedTrainee,
//       ]);

//       // Auto-select and close
//       handleTraineeSelect(processedTrainee);
//     } catch (error) {
//       console.error("Error processing new trainee:", error);
//       // Fallback with local organization data
//       const fallbackTrainee = {
//         ...newTrainee,
//         job_detail: {
//           organization_id: selectedOrgId,
//         },
//       };
//       setFilteredTrainees((prev) => [...prev, fallbackTrainee]);
//       handleTraineeSelect(fallbackTrainee);
//     }
//   };

//   // Filter trainees based on filter fields.
//   const filteredRows = filteredTrainees.filter((trainee) => {
//     const fullNameCombined = `${trainee.first_name?.en || ""} ${
//       trainee.middle_name?.en || ""
//     } ${trainee.last_name?.en || ""}`.toLowerCase();
//     const phone = String(trainee.phone || "");
//     const orgName = displayOrgName(trainee).toLowerCase();
//     const gender =
//       typeof trainee.gender === "object"
//         ? (trainee.gender.en || "").toLowerCase()
//         : (trainee.gender || "").toLowerCase();
//     const empId = (trainee.emp_id || "").toLowerCase();

//     return (
//       fullNameCombined.includes(filter.fullName.toLowerCase()) &&
//       phone.includes(filter.phone.toLowerCase()) &&
//       orgName.includes(filter.organization.toLowerCase()) &&
//       gender.includes(filter.gender.toLowerCase()) &&
//       empId.includes(filter.empId.toLowerCase())
//     );
//   });

//   // Sort trainees so that ones with the selected organization appear first.
//   const sortedRows = filteredRows.slice().sort((a, b) => {
//     const aOrgId =
//       a.job_detail && a.job_detail.organization_id
//         ? a.job_detail.organization_id._id || ""
//         : "";
//     const bOrgId =
//       b.job_detail && b.job_detail.organization_id
//         ? b.job_detail.organization_id._id || ""
//         : "";
//     const aMatches = selectedOrgId
//       ? selectedOrgId.toString() === aOrgId.toString()
//       : true;
//     const bMatches = selectedOrgId
//       ? selectedOrgId.toString() === bOrgId.toString()
//       : true;
//     return aMatches === bMatches ? 0 : aMatches ? -1 : 1;
//   });

//   // Create a ref for the full name input container.
//   const fullNameContainerRef = useRef(null);

//   return (
//     <>
//       {/* Custom CSS for modal z-index */}
//       <style>
//         {`
//           .custom-modal .modal-dialog {
//             z-index: 99999 !important;
//           }
//         `}
//       </style>
//       <div
//         style={{
//           border: "1px solid #ddd",
//           borderRadius: "8px",
//           padding: "15px",
//           backgroundColor: "#f0f4f8",
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "15px",
//           alignItems: "center",
//         }}
//       >
//         {/* Full Name Input */}
//         <div
//           style={{ flex: "1", position: "relative" }}
//           ref={fullNameContainerRef}
//         >
//           <label>Full Name:</label>
//           <input
//             type="text"
//             value={fullName}
//             onChange={handleNameChange}
//             placeholder="Enter Full Name"
//             style={{
//               width: "100%",
//               padding: "6px",
//               borderRadius: "4px",
//               border: "1px solid #ccc",
//             }}
//           />

//           {/* Trainee Selection Overlay */}

//           <Overlay
//             target={fullNameContainerRef.current}
//             show={isOverlayOpen}
//             placement="bottom-start"
//             container={fullNameContainerRef.current || document.body}
//             containerPadding={10}
//           >
//             {({ placement, arrowProps, show: _show, popper, ...props }) => (
//               <div
//                 {...props}
//                 style={{
//                   backgroundColor: "white",
//                   padding: "10px",
//                   border: "1px solid #ddd",
//                   borderRadius: "4px",
//                   width: "auto",
//                   maxWidth: "90vw",
//                   maxHeight: "400px", // set maximum height
//                   overflowY: "auto", // enable vertical scroll when content exceeds maxHeight
//                   zIndex: 9000,
//                   ...props.style,
//                 }}
//               >
//                 <Table
//                   bordered
//                   hover
//                   responsive
//                   size="sm"
//                   style={{ tableLayout: "auto" }}
//                 >
//                   <thead>
//                     <tr>
//                       <th>
//                         <Form.Control
//                           type="text"
//                           placeholder="Full Name"
//                           value={filter.fullName}
//                           onChange={(e) =>
//                             setFilter({ ...filter, fullName: e.target.value })
//                           }
//                         />
//                       </th>
//                       <th>
//                         <Form.Control
//                           type="text"
//                           placeholder="Phone"
//                           value={filter.phone}
//                           onChange={(e) =>
//                             setFilter({ ...filter, phone: e.target.value })
//                           }
//                         />
//                       </th>
//                       <th>
//                         <Form.Control
//                           type="text"
//                           placeholder="Organization"
//                           value={filter.organization}
//                           onChange={(e) =>
//                             setFilter({
//                               ...filter,
//                               organization: e.target.value,
//                             })
//                           }
//                         />
//                       </th>
//                       <th>
//                         <Form.Control
//                           type="text"
//                           placeholder="Filter Gender"
//                           value={filter.gender}
//                           onChange={(e) =>
//                             setFilter({ ...filter, gender: e.target.value })
//                           }
//                         />
//                       </th>
//                       <th>
//                         <Form.Control
//                           type="text"
//                           placeholder="Emp ID"
//                           value={filter.empId}
//                           onChange={(e) =>
//                             setFilter({ ...filter, empId: e.target.value })
//                           }
//                         />
//                       </th>
//                       <th>Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {sortedRows && sortedRows.length > 0 ? (
//                       sortedRows.map((trainee) => {
//                         const traineeOrgId =
//                           trainee.job_detail &&
//                           trainee.job_detail.organization_id
//                             ? trainee.job_detail.organization_id._id || ""
//                             : "";
//                         const showSelectButton =
//                           !selectedOrgId ||
//                           selectedOrgId.toString() === traineeOrgId.toString();
//                         return (
//                           <tr key={trainee._id}>
//                             <td style={{ whiteSpace: "nowrap" }}>
//                               {`${trainee.first_name?.en || ""} ${
//                                 trainee.middle_name?.en || ""
//                               } ${trainee.last_name?.en || ""}`}
//                             </td>
//                             <td>{trainee.phone}</td>
//                             <td style={{ whiteSpace: "nowrap" }}>
//                               {displayOrgName(trainee, organizations)}
//                             </td>
//                             <td>
//                               {typeof trainee.gender === "object"
//                                 ? trainee.gender.en
//                                 : trainee.gender}
//                             </td>
//                             <td>{trainee.emp_id || "N/A"}</td>
//                             <td>
//                               <div
//                                 style={{
//                                   display: "flex",
//                                   flexDirection: "row",
//                                   gap: "5px",
//                                 }}
//                               >
//                                 {showSelectButton ? (
//                                   <Button
//                                     variant="success"
//                                     size="sm"
//                                     onClick={() => handleTraineeSelect(trainee)}
//                                   >
//                                     Select
//                                   </Button>
//                                 ) : (
//                                   <Button
//                                     variant="secondary"
//                                     size="sm"
//                                     style={{ whiteSpace: "nowrap" }}
//                                     onClick={() => openUpdateOrgModal(trainee)}
//                                   >
//                                     Update Job Detail
//                                   </Button>
//                                 )}
//                                 <Button
//                                   variant="primary"
//                                   size="sm"
//                                   style={{ whiteSpace: "nowrap" }}
//                                   onClick={() =>
//                                     handleShowTrainingHistory(trainee)
//                                   }
//                                 >
//                                   View History
//                                 </Button>
//                               </div>
//                             </td>
//                           </tr>
//                         );
//                       })
//                     ) : (
//                       <tr>
//                         <td colSpan="6" className="text-center">
//                           No trainees found.{" "}
//                           <Button
//                             variant="primary"
//                             size="sm"
//                             onClick={() => setShowCreateTraineeModal(true)}
//                           >
//                             Create New Trainee
//                           </Button>
//                         </td>
//                       </tr>
//                     )}
//                   </tbody>
//                 </Table>
//                 <Button
//                   variant="secondary"
//                   onClick={() => setIsOverlayOpen(false)}
//                   style={{ marginTop: "10px" }}
//                 >
//                   Close
//                 </Button>
//               </div>
//             )}
//           </Overlay>
//         </div>

//         {/* Role Dropdown */}
//         <div style={{ flex: "1" }}>
//           <label>Role:</label>
//           {rolesLoading ? (
//             <Spinner animation="border" size="sm" />
//           ) : (
//             <select
//               value={detail.role_id}
//               onChange={(e) => onChange({ ...detail, role_id: e.target.value })}
//               required
//               className="custom-select"
//               style={{
//                 width: "100%",
//                 padding: "6px",
//                 borderRadius: "4px",
//                 border: "1px solid #ccc",
//                 color: detail.role_id ? "black" : "gray",
//               }}
//             >
//               <option value="" disabled hidden>
//                 -- Select Role --
//               </option>
//               {roles.map((role) => (
//                 <option key={role._id} value={role._id}>
//                   {role.role_name.en}
//                 </option>
//               ))}
//             </select>
//           )}
//         </div>

//         {/* Training Type Dropdown */}
//         <div style={{ flex: "1" }}>
//           <label>Training Type:</label>
//           <select
//             value={detail.training_type}
//             onChange={(e) =>
//               onChange({ ...detail, training_type: e.target.value })
//             }
//             required
//             style={{
//               width: "100%",
//               padding: "6px",
//               borderRadius: "4px",
//               border: "1px solid #ccc",
//               color: detail.training_type ? "black" : "gray",
//             }}
//           >
//             <option value="" disabled hidden style={{ color: "gray" }}>
//               -- Select Training Type --
//             </option>
//             <option value="New" style={{ color: "black" }}>
//               New
//             </option>
//             <option value="Refreshment" style={{ color: "black" }}>
//               Refreshment
//             </option>
//           </select>
//         </div>

//         {/* Remove Button */}
//         <div style={{ display: "flex", alignItems: "flex-end" }}>
//           <FaTimes
//             className="text-danger me-3"
//             style={{ cursor: "pointer", marginTop: "20px" }}
//             title="Cancel Request Trainee"
//             onClick={onRemove}
//           />
//         </div>

//         {/* Update Organization Modal */}
//         <Modal
//           show={showUpdateOrgModal}
//           onHide={() => setShowUpdateOrgModal(false)}
//           centered
//           size="md"
//           aria-labelledby="update-job-detail-modal"
//           dialogClassName="custom-modal"
//           container={document.body}
//           style={{ zIndex: 99999 }}
//         >
//           <Modal.Header closeButton>
//             <Modal.Title id="update-job-detail-modal">
//               Update Job Detail
//             </Modal.Title>
//           </Modal.Header>
//           <Modal.Body>
//             <Form onSubmit={handleUpdateOrgSubmit}>
//               <Form.Group controlId="organizationId">
//                 <Form.Label>Organization</Form.Label>
//                 <Form.Select
//                   value={updateOrgData.organization_id || ""}
//                   onChange={(e) =>
//                     setUpdateOrgData({
//                       ...updateOrgData,
//                       organization_id: e.target.value,
//                     })
//                   }
//                   required
//                 >
//                   <option value="">Select an Organization</option>
//                   {organizations.length > 0 ? (
//                     organizations.map((org) => (
//                       <option key={org._id} value={org._id}>
//                         {org.org_name_en}
//                       </option>
//                     ))
//                   ) : (
//                     <option disabled>Loading organizations...</option>
//                   )}
//                 </Form.Select>
//               </Form.Group>
//               <Form.Group controlId="responsibility">
//                 <Form.Label>Responsibility</Form.Label>
//                 <Form.Control
//                   type="text"
//                   value={updateOrgData.responsibility}
//                   onChange={(e) =>
//                     setUpdateOrgData({
//                       ...updateOrgData,
//                       responsibility: e.target.value,
//                     })
//                   }
//                   required
//                 />
//               </Form.Group>
//               <Form.Group controlId="description">
//                 <Form.Label>Description</Form.Label>
//                 <Form.Control
//                   type="text"
//                   value={updateOrgData.description}
//                   onChange={(e) =>
//                     setUpdateOrgData({
//                       ...updateOrgData,
//                       description: e.target.value,
//                     })
//                   }
//                 />
//               </Form.Group>
//               <Button
//                 variant="primary"
//                 type="submit"
//                 style={{ marginTop: "10px" }}
//               >
//                 Update Job Detail
//               </Button>
//             </Form>
//           </Modal.Body>
//         </Modal>

//         {/* Create New Trainee Modal */}
//         <Modal
//           show={showCreateTraineeModal}
//           onHide={() => setShowCreateTraineeModal(false)}
//           centered
//           size="md"
//           aria-labelledby="create-trainee-modal"
//           dialogClassName="custom-modal"
//           container={document.body}
//           style={{ zIndex: 99999 }}
//         >
//           <Modal.Header closeButton>
//             <Modal.Title id="create-trainee-modal">
//               Create New Trainee
//             </Modal.Title>
//           </Modal.Header>
//           <Modal.Body>
//             <TraineeForm
//               organization_id={selectedOrgId || ""}
//               onTraineeCreated={handleNewTraineeCreated}
//             />
//           </Modal.Body>
//         </Modal>

//         {/* Training History Modal */}
//         <Modal
//           show={showTrainingHistoryModal}
//           onHide={() => setShowTrainingHistoryModal(false)}
//           centered
//           size="xl"
//           aria-labelledby="training-history-modal"
//           dialogClassName="custom-modal"
//           container={document.body}
//           style={{ zIndex: 99999 }}
//         >
//           <Modal.Header closeButton className="py-2 px-3">
//             <Modal.Title
//               id="training-history-modal"
//               style={{ fontSize: "1.2rem", fontWeight: "bold" }}
//             >
//               Training History for{" "}
//               {trainingHistoryTrainee
//                 ? `${trainingHistoryTrainee.first_name?.en} ${trainingHistoryTrainee.middle_name?.en} ${trainingHistoryTrainee.last_name?.en}`
//                 : ""}
//             </Modal.Title>
//           </Modal.Header>
//           <Modal.Body>
//             <TraineeScheduleHistory
//               traineeId={
//                 trainingHistoryTrainee ? trainingHistoryTrainee._id : ""
//               }
//             />
//           </Modal.Body>
//           <Modal.Footer className="py-1 px-3">
//             <Button
//               variant="secondary"
//               onClick={() => setShowTrainingHistoryModal(false)}
//             >
//               Close
//             </Button>
//           </Modal.Footer>
//         </Modal>
//       </div>
//     </>
//   );
// };

// export default RequestDetailForm;

import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Overlay, Button, Table, Spinner, Form, Modal } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import TraineeForm from "../Trainee/TraineeForm";
import TraineeScheduleHistory from "../Trainee/TraineeScheduleHistory";
import { FaEdit, FaTrash, FaEye, FaTimes } from "react-icons/fa";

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

// const displayOrgName = (trainee) => {
//   if (!trainee) return "N/A";
//   // Handle both array and object job_detail formats
//   const jobDetail = Array.isArray(trainee.job_detail)
//     ? trainee.job_detail[0]
//     : trainee.job_detail;

//   if (!jobDetail || !jobDetail.organization_id) return "N/A";

//   // If organization is already populated (object with org_name_en)
//   if (
//     typeof jobDetail.organization_id === "object" &&
//     jobDetail.organization_id.org_name_en
//   ) {
//     return jobDetail.organization_id.org_name_en;
//     // return "sampleorg";
//   }

//   // If we only have the organization ID, we need to fetch the name
//   // return "N/A"; // We'll improve this below
//   return jobDetail.organization_id;
// };

const displayOrgName = (trainee, organizations = []) => {
  if (!trainee) return "N/A";

  // Handle both array and object job_detail formats
  const jobDetail = Array.isArray(trainee.job_detail)
    ? trainee.job_detail[0]
    : trainee.job_detail;

  if (!jobDetail || !jobDetail.organization_id) return "N/A";

  // Case 1: Already populated organization object
  if (typeof jobDetail.organization_id === "object") {
    return jobDetail.organization_id.org_name_en || "N/A";
  }

  // Case 2: Organization ID string - look up in organizations list
  if (typeof jobDetail.organization_id === "string") {
    const org = organizations.find((o) => o._id === jobDetail.organization_id);
    return org?.org_name_en || jobDetail.organization_id; // Fallback to ID if name not found
  }

  return "N/A";
};
const RequestDetailForm = ({ detail, onChange, onRemove, selectedOrgId }) => {
  const { roles, loading: rolesLoading } = useRoles();
  const [fullName, setFullName] = useState("");
  //const [organizations, setOrganizations] = useState([]);
  const [filteredTrainees, setFilteredTrainees] = useState([]);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState(null);

  // Modal states
  const [showUpdateOrgModal, setShowUpdateOrgModal] = useState(false);
  const [showCreateTraineeModal, setShowCreateTraineeModal] = useState(false);
  const [showTrainingHistoryModal, setShowTrainingHistoryModal] =
    useState(false);

  // And fetch organizations on mount
  useEffect(() => {
    const fetchOrgs = async () => {
      const response = await axios.get("/api/organizations");
      setOrganizations(response.data);
    };
    fetchOrgs();
  }, []);

  // Other state values
  const [updateOrgData, setUpdateOrgData] = useState({
    segment: "",
    org_name_en: "",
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
  // Filter state for multiple columns
  const [filter, setFilter] = useState({
    fullName: "",
    gender: "",
    phone: "",
    empId: "",
    organization: "",
    responsibility: "",
  });
  const [trainingHistoryTrainee, setTrainingHistoryTrainee] = useState(null);

  // Pre-populate fullName when editing if trainee_id is populated
  useEffect(() => {
    if (detail.trainee_id && typeof detail.trainee_id === "object") {
      const name = `${detail.trainee_id.first_name?.en || ""} ${
        detail.trainee_id.middle_name?.en || ""
      } ${detail.trainee_id.last_name?.en || ""}`.trim();
      setFullName(name);
    }
  }, [detail.trainee_id]);

  useEffect(() => {
    if (!detail.enroll_status) {
      onChange({ ...detail, enroll_status: "Pending" });
    }
  }, [detail, onChange]);

  // Fetch trainees by name (server call)
  const fetchTraineesByName = async (name) => {
    try {
      const response = await axios.get(`/api/trainees/name/${name}`);
      if (response.data.success && Array.isArray(response.data.trainees)) {
        setFilteredTrainees(response.data.trainees);
      } else {
        setFilteredTrainees([]);
      }
      setIsOverlayOpen(true);
    } catch (error) {
      console.error("Error fetching trainees by name:", error);
      setFilteredTrainees([]);
      setIsOverlayOpen(true);
    }
  };

  // Fetch organizations for the update modal.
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

  // Update fullName state and filter.fullName
  const handleNameChange = (e) => {
    const name = e.target.value;
    setFullName(name);
    setFilter((prev) => ({ ...prev, fullName: name }));
    if (typingTimeout) clearTimeout(typingTimeout);
    if (name.length >= 1) {
      const newTimeout = setTimeout(() => {
        fetchTraineesByName(name);
      }, 500);
      setTypingTimeout(newTimeout);
    } else {
      setFilteredTrainees([]);
      setIsOverlayOpen(false);
    }
  };

  // When "Select" is clicked, update trainee details.
  // const handleTraineeSelect = (trainee) => {
  //   const traineeOrgId =
  //     trainee.job_detail && trainee.job_detail.organization_id
  //       ? trainee.job_detail.organization_id._id || ""
  //       : "";
  //   if (selectedOrgId && selectedOrgId.toString() !== traineeOrgId.toString()) {
  //     alert("Please update the organization first.");
  //     return;
  //   }
  //   const selectedFullName = `${trainee.first_name?.en || ""} ${
  //     trainee.middle_name?.en || ""
  //   } ${trainee.last_name?.en || ""}`.trim();
  //   onChange({
  //     ...detail,
  //     trainee_id: trainee._id,
  //     phone: trainee.phone,
  //     organization_id: traineeOrgId,
  //   });
  //   setFullName(selectedFullName);
  //   setFilteredTrainees([]);
  //   setIsOverlayOpen(false);
  // };
  const handleTraineeSelect = (trainee) => {
    // Get organization ID whether it's populated object or string ID
    const getOrgId = () => {
      const jobDetail = Array.isArray(trainee.job_detail) 
        ? trainee.job_detail[0] 
        : trainee.job_detail;
  
      if (!jobDetail?.organization_id) return "";
      
      return typeof jobDetail.organization_id === 'object'
        ? jobDetail.organization_id._id?.toString() 
        : jobDetail.organization_id.toString();
    };
  
    const traineeOrgId = getOrgId();
    const currentOrgId = selectedOrgId?.toString();
  
    // Validate organization match
    if (currentOrgId && currentOrgId !== traineeOrgId) {
      alert("Selected trainee's organization doesn't match. Please update the organization first.");
      return;
    }
  
    // Build name safely
    const nameParts = [
      trainee.first_name?.en,
      trainee.middle_name?.en,
      trainee.last_name?.en
    ].filter(Boolean);
  
    const selectedFullName = nameParts.join(" ").trim();
  
    // Update parent state
    onChange({
      ...detail,
      trainee_id: trainee._id,
      phone: trainee.phone || "",
      organization_id: traineeOrgId,
    });
  
    // Clear search state
    setFullName(selectedFullName);
    setFilteredTrainees(prev => prev.filter(t => t._id !== trainee._id));
    setIsOverlayOpen(false);
  };

  const handleShowTrainingHistory = (trainee) => {
    setTrainingHistoryTrainee(trainee);
    setShowTrainingHistoryModal(true);
  };

  const openUpdateOrgModal = (trainee) => {
    setCurrentTraineeForUpdate(trainee);
    setTraineeId(trainee._id);
    setUpdateOrgData({
      segment: "",
      org_name_en: "",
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

  // After update, re-fetch trainees to update the overlay.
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
      // Re-fetch trainees using the current fullName filter to update the overlay.
      fetchTraineesByName(fullName);
    } catch (error) {
      console.error("Error updating job detail:", error);
      alert("Failed to update job detail. Please try again.");
    }
  };

  // Callback for when a new trainee is created.

  // const handleNewTraineeCreated = async (newTrainee) => {
  //   setShowCreateTraineeModal(false);

  //   try {
  //     // Fetch updated trainee details to ensure organization data is included
  //     const response = await fetch(`/api/trainees/${newTrainee._id}`);
  //     const updatedTrainee = await response.json();

  //     console.log("Updated Trainee Data:", updatedTrainee);

  //     setFilteredTrainees((prev) => [updatedTrainee, ...prev]);
  //   } catch (error) {
  //     console.error("Error fetching updated trainee:", error);
  //     setFilteredTrainees((prev) => [newTrainee, ...prev]);
  //   }
  // };

  // const handleNewTraineeCreated = async (newTrainee) => {
  //   setShowCreateTraineeModal(false);

  //   try {
  //     // Fetch the full trainee data with populated organization
  //     const response = await axios.get(`/api/trainees/${newTrainee._id}`, {
  //       params: { populate: "job_detail.organization_id" },
  //     });

  //     const populatedTrainee = response.data;

  //     // Update the filtered trainees list
  //     setFilteredTrainees((prev) => [populatedTrainee, ...prev]);

  //     // Select the new trainee automatically
  //     handleTraineeSelect(populatedTrainee);
  //   } catch (error) {
  //     console.error("Error fetching trainee details:", error);
  //     // Fallback to the basic data if fetch fails
  //     setFilteredTrainees((prev) => [newTrainee, ...prev]);
  //     handleTraineeSelect(newTrainee);
  //   }
  // };

  const handleNewTraineeCreated = async (newTrainee) => {
    setShowCreateTraineeModal(false);

    try {
      // Force refresh organizations list
      await fetchOrganizations();

      // Fetch with deep population
      const { data } = await axios.get(`/api/trainees/${newTrainee._id}`, {
        params: {
          populate: "job_detail.organization_id",
          fresh: Date.now(), // Bypass cache
        },
      });

      // Process job_detail format
      const processedTrainee = {
        ...data,
        job_detail: Array.isArray(data.job_detail)
          ? data.job_detail
          : [data.job_detail].filter(Boolean),
      };

      // Update UI state
      setFilteredTrainees((prev) => [
        ...prev.filter((t) => t._id !== processedTrainee._id),
        processedTrainee,
      ]);

      // Auto-select and close
      handleTraineeSelect(processedTrainee);
    } catch (error) {
      console.error("Error processing new trainee:", error);
      // Fallback with local organization data
      const fallbackTrainee = {
        ...newTrainee,
        job_detail: {
          organization_id: selectedOrgId,
        },
      };
      setFilteredTrainees((prev) => [...prev, fallbackTrainee]);
      handleTraineeSelect(fallbackTrainee);
    }
  };

  // Filter trainees based on filter fields.
  const filteredRows = filteredTrainees.filter((trainee) => {
    const fullNameCombined = `${trainee.first_name?.en || ""} ${
      trainee.middle_name?.en || ""
    } ${trainee.last_name?.en || ""}`.toLowerCase();
    const phone = String(trainee.phone || "");
    const orgName = displayOrgName(trainee).toLowerCase();
    const gender =
      typeof trainee.gender === "object"
        ? (trainee.gender.en || "").toLowerCase()
        : (trainee.gender || "").toLowerCase();
    const empId = (trainee.emp_id || "").toLowerCase();

    return (
      fullNameCombined.includes(filter.fullName.toLowerCase()) &&
      phone.includes(filter.phone.toLowerCase()) &&
      orgName.includes(filter.organization.toLowerCase()) &&
      gender.includes(filter.gender.toLowerCase()) &&
      empId.includes(filter.empId.toLowerCase())
    );
  });

  // Sort trainees so that ones with the selected organization appear first.
  const sortedRows = filteredRows.slice().sort((a, b) => {
    const aOrgId =
      a.job_detail && a.job_detail.organization_id
        ? a.job_detail.organization_id._id || ""
        : "";
    const bOrgId =
      b.job_detail && b.job_detail.organization_id
        ? b.job_detail.organization_id._id || ""
        : "";
    const aMatches = selectedOrgId
      ? selectedOrgId.toString() === aOrgId.toString()
      : true;
    const bMatches = selectedOrgId
      ? selectedOrgId.toString() === bOrgId.toString()
      : true;
    return aMatches === bMatches ? 0 : aMatches ? -1 : 1;
  });

  // Create a ref for the full name input container.
  const fullNameContainerRef = useRef(null);

  return (
    <>
      {/* Custom CSS for modal z-index */}
      <style>
        {`
          .custom-modal .modal-dialog {
            z-index: 99999 !important;
          }
        `}
      </style>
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
        {/* Full Name Input */}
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

          {/* Trainee Selection Overlay */}

          <Overlay
            target={fullNameContainerRef.current}
            show={isOverlayOpen}
            placement="bottom-start"
            container={fullNameContainerRef.current || document.body}
            containerPadding={10}
          >
            {({ placement, arrowProps, show: _show, popper, ...props }) => (
              <div
                {...props}
                style={{
                  backgroundColor: "white",
                  padding: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  width: "auto",
                  maxWidth: "90vw",
                  maxHeight: "400px", // set maximum height
                  overflowY: "auto", // enable vertical scroll when content exceeds maxHeight
                  zIndex: 9000,
                  ...props.style,
                }}
              >
                <Table
                  bordered
                  hover
                  responsive
                  size="sm"
                  style={{ tableLayout: "auto" }}
                >
                  <thead>
                    <tr>
                      <th>
                        <Form.Control
                          type="text"
                          placeholder="Full Name"
                          value={filter.fullName}
                          onChange={(e) =>
                            setFilter({ ...filter, fullName: e.target.value })
                          }
                        />
                      </th>
                      <th>
                        <Form.Control
                          type="text"
                          placeholder="Phone"
                          value={filter.phone}
                          onChange={(e) =>
                            setFilter({ ...filter, phone: e.target.value })
                          }
                        />
                      </th>
                      <th>
                        <Form.Control
                          type="text"
                          placeholder="Organization"
                          value={filter.organization}
                          onChange={(e) =>
                            setFilter({
                              ...filter,
                              organization: e.target.value,
                            })
                          }
                        />
                      </th>
                      <th>
                        <Form.Control
                          type="text"
                          placeholder="Filter Gender"
                          value={filter.gender}
                          onChange={(e) =>
                            setFilter({ ...filter, gender: e.target.value })
                          }
                        />
                      </th>
                      <th>
                        <Form.Control
                          type="text"
                          placeholder="Emp ID"
                          value={filter.empId}
                          onChange={(e) =>
                            setFilter({ ...filter, empId: e.target.value })
                          }
                        />
                      </th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedRows && sortedRows.length > 0 ? (
                      sortedRows.map((trainee) => {
                        const traineeOrgId =
                          trainee.job_detail &&
                          trainee.job_detail.organization_id
                            ? trainee.job_detail.organization_id._id || ""
                            : "";
                        const showSelectButton =
                          !selectedOrgId ||
                          selectedOrgId.toString() === traineeOrgId.toString();
                        return (
                          <tr key={trainee._id}>
                            <td style={{ whiteSpace: "nowrap" }}>
                              {`${trainee.first_name?.en || ""} ${
                                trainee.middle_name?.en || ""
                              } ${trainee.last_name?.en || ""}`}
                            </td>
                            <td>{trainee.phone}</td>
                            <td style={{ whiteSpace: "nowrap" }}>
                              {displayOrgName(trainee, organizations)}
                            </td>
                            <td>
                              {typeof trainee.gender === "object"
                                ? trainee.gender.en
                                : trainee.gender}
                            </td>
                            <td>{trainee.emp_id || "N/A"}</td>
                            <td>
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "row",
                                  gap: "5px",
                                }}
                              >
                                {showSelectButton ? (
                                  <Button
                                    variant="success"
                                    size="sm"
                                    onClick={() => handleTraineeSelect(trainee)}
                                  >
                                    Select
                                  </Button>
                                ) : (
                                  <Button
                                    variant="secondary"
                                    size="sm"
                                    style={{ whiteSpace: "nowrap" }}
                                    onClick={() => openUpdateOrgModal(trainee)}
                                  >
                                    Update Job Detail
                                  </Button>
                                )}
                                <Button
                                  variant="primary"
                                  size="sm"
                                  style={{ whiteSpace: "nowrap" }}
                                  onClick={() =>
                                    handleShowTrainingHistory(trainee)
                                  }
                                >
                                  View History
                                </Button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center">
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
                <Button
                  variant="secondary"
                  onClick={() => setIsOverlayOpen(false)}
                  style={{ marginTop: "10px" }}
                >
                  Close
                </Button>
              </div>
            )}
          </Overlay>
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
              className="custom-select"
              style={{
                width: "100%",
                padding: "6px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                color: detail.role_id ? "black" : "gray",
              }}
            >
              <option value="" disabled hidden>
                -- Select Role --
              </option>
              {roles.map((role) => (
                <option key={role._id} value={role._id}>
                  {role.role_name.en}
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
              color: detail.training_type ? "black" : "gray",
            }}
          >
            <option value="" disabled hidden style={{ color: "gray" }}>
              -- Select Training Type --
            </option>
            <option value="New" style={{ color: "black" }}>
              New
            </option>
            <option value="Refreshment" style={{ color: "black" }}>
              Refreshment
            </option>
          </select>
        </div>

        {/* Remove Button */}
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <FaTimes
            className="text-danger me-3"
            style={{ cursor: "pointer", marginTop: "20px" }}
            title="Cancel Request Trainee"
            onClick={onRemove}
          />
        </div>

        {/* Update Organization Modal */}
        <Modal
          show={showUpdateOrgModal}
          onHide={() => setShowUpdateOrgModal(false)}
          centered
          size="md"
          aria-labelledby="update-job-detail-modal"
          dialogClassName="custom-modal"
          container={document.body}
          style={{ zIndex: 99999 }}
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
                        {org.org_name_en}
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
          dialogClassName="custom-modal"
          container={document.body}
          style={{ zIndex: 99999 }}
        >
          <Modal.Header closeButton>
            <Modal.Title id="create-trainee-modal">
              Create New Trainee
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <TraineeForm
              organization_id={selectedOrgId || ""}
              onTraineeCreated={handleNewTraineeCreated}
            />
          </Modal.Body>
        </Modal>

        {/* Training History Modal */}
        <Modal
          show={showTrainingHistoryModal}
          onHide={() => setShowTrainingHistoryModal(false)}
          centered
          size="xl"
          aria-labelledby="training-history-modal"
          dialogClassName="custom-modal"
          container={document.body}
          style={{ zIndex: 99999 }}
        >
          <Modal.Header closeButton className="py-2 px-3">
            <Modal.Title
              id="training-history-modal"
              style={{ fontSize: "1.2rem", fontWeight: "bold" }}
            >
              Training History for{" "}
              {trainingHistoryTrainee
                ? `${trainingHistoryTrainee.first_name?.en} ${trainingHistoryTrainee.middle_name?.en} ${trainingHistoryTrainee.last_name?.en}`
                : ""}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <TraineeScheduleHistory
              traineeId={
                trainingHistoryTrainee ? trainingHistoryTrainee._id : ""
              }
            />
          </Modal.Body>
          <Modal.Footer className="py-1 px-3">
            <Button
              variant="secondary"
              onClick={() => setShowTrainingHistoryModal(false)}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </>
  );
};

export default RequestDetailForm;
