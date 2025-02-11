// import React, { useState, useEffect } from "react";
// import RequestDetailForm from "./RequestDetailForm";
// import axios from "axios";
// import { v4 as uuidv4 } from "uuid"; // For unique keys

// const RequestForm = ({ onSubmit, currentRequest }) => {
//   const [orgId, setOrgId] = useState(currentRequest?.org_id || "");
//   const [requestDate, setRequestDate] = useState(
//     currentRequest?.request_date || ""
//   );
//   const [referenceNumber, setReferenceNumber] = useState(
//     currentRequest?.reference_number || ""
//   );
//   const [details, setDetails] = useState(
//     (currentRequest?.details || []).map((detail) => ({
//       ...detail,
//       key: uuidv4(),
//     }))
//   );
//   const [organizations, setOrganizations] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchOrganizations = async () => {
//       setLoading(true);
//       try {
//         const response = await axios.get("/api/organizations");
//         setOrganizations(response.data);
//         setError("");
//       } catch (err) {
//         setError("Failed to fetch organizations. Please try again later.");
//         console.error("Error fetching organizations:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchOrganizations();
//   }, []);

//   const handleAddDetail = () => {
//     if (!orgId || !requestDate) {
//       alert("Please select an Organization and enter a Request Date first.");
//       return;
//     }

//     const lastDetail = details[details.length - 1];
//     if (
//       lastDetail &&
//       (!lastDetail.trainee_id ||
//         !lastDetail.role_id.length ||
//         !lastDetail.training_type)
//     ) {
//       alert("Please complete the last detail before adding a new one.");
//       return;
//     }

//     setDetails([
//       ...details,
//       {
//         key: uuidv4(),
//         trainee_id: "",
//         role_id: [],
//         training_type: "",
//         enroll_status: "Pending",
//       },
//     ]);
//   };

//   const handleDetailChange = (index, updatedDetail) => {
//     const updatedDetails = [...details];
//     updatedDetails[index] = updatedDetail;
//     setDetails(updatedDetails);
//   };

//   const handleRemoveDetail = (index) => {
//     const updatedDetails = details.filter((_, i) => i !== index);
//     setDetails(updatedDetails);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const invalidDetails = details.filter(
//       (detail) =>
//         !detail.trainee_id ||
//         !detail.role_id.length ||
//         !detail.training_type ||
//         !detail.enroll_status
//     );

//     if (invalidDetails.length > 0) {
//       alert("Please check the request details for missing fields.");
//       console.error("Invalid details:", invalidDetails);
//       return;
//     }

//     if (orgId && requestDate && referenceNumber) {
//       onSubmit({
//         org_id: orgId,
//         request_date: requestDate,
//         reference_number: referenceNumber,
//         details,
//       });
//     } else {
//       alert("Organization, Request Date, and Reference Number are required.");
//     }
//   };

//   const isFormValid =
//     orgId &&
//     requestDate &&
//     referenceNumber &&
//     details.every(
//       (detail) =>
//         detail.trainee_id && detail.role_id.length > 0 && detail.training_type
//     );

//   return (
//     <div
//       style={{
//         border: "1px solid #ddd",
//         borderRadius: "8px",
//         padding: "15px",
//         backgroundColor: "#f0f4f8",
//       }}
//     >
//       <form onSubmit={handleSubmit}>
//         <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
//           {/* Organization Select */}
//           <div style={{ flex: "1", maxWidth: "200px" }}>
//             <label style={{ fontSize: "14px", fontWeight: "bold" }}>
//               Organization:
//             </label>
//             {loading ? (
//               <p>Loading organizations...</p>
//             ) : error ? (
//               <p style={{ color: "red" }}>{error}</p>
//             ) : (
//               <select
//                 value={orgId}
//                 onChange={(e) => setOrgId(e.target.value)}
//                 required
//                 style={{
//                   width: "100%",
//                   padding: "6px",
//                   borderRadius: "4px",
//                   border: "1px solid #ccc",
//                   marginTop: "5px",
//                   fontSize: "13px",
//                 }}
//               >
//                 <option value="">Select Organization</option>
//                 {organizations.map((org) => (
//                   <option key={org._id} value={org._id}>
//                     {org.org_name_eng}
//                   </option>
//                 ))}
//               </select>
//             )}
//           </div>

//           {/* Request Date */}
//           <div style={{ flex: "1", maxWidth: "200px" }}>
//             <label style={{ fontSize: "14px", fontWeight: "bold" }}>
//               Request Date:
//             </label>
//             <input
//               type="date"
//               value={requestDate}
//               onChange={(e) => setRequestDate(e.target.value)}
//               required
//               style={{
//                 width: "100%",
//                 padding: "6px",
//                 borderRadius: "4px",
//                 border: "1px solid #ccc",
//                 marginTop: "5px",
//                 fontSize: "13px",
//               }}
//             />
//           </div>

//           {/* Reference Number */}
//           <div style={{ flex: "1", maxWidth: "200px" }}>
//             <label style={{ fontSize: "14px", fontWeight: "bold" }}>
//               Reference Number:
//             </label>
//             <input
//               type="text"
//               value={referenceNumber}
//               onChange={(e) => setReferenceNumber(e.target.value)}
//               required
//               style={{
//                 width: "100%",
//                 padding: "6px",
//                 borderRadius: "4px",
//                 border: "1px solid #ccc",
//                 marginTop: "5px",
//                 fontSize: "13px",
//               }}
//             />
//           </div>
//         </div>

//         <h4 style={{ marginTop: "20px" }}>Add Requested Trainees</h4>
//         {details.map((detail, index) => (
//           <RequestDetailForm
//             key={detail.key} // Unique key for React rendering
//             detail={detail}
//             orgId={orgId}
//             onChange={(updatedDetail) =>
//               handleDetailChange(index, updatedDetail)
//             }
//             onRemove={() => handleRemoveDetail(index)}
//             requestFormStatus={orgId && requestDate && referenceNumber}
//           />
//         ))}

//         <div className="d-flex mt-3" style={{ gap: "10px" }}>
//           <button
//             type="button"
//             onClick={handleAddDetail}
//             disabled={!orgId || !requestDate}
//             style={{
//               backgroundColor: orgId && requestDate ? "#28a745" : "#ccc",
//               color: "#fff",
//               border: "none",
//               borderRadius: "4px",
//               padding: "6px 12px",
//               fontSize: "14px",
//               cursor: orgId && requestDate ? "pointer" : "not-allowed",
//             }}
//           >
//             Add Request Detail
//           </button>
//           <button
//             type="submit"
//             disabled={!isFormValid}
//             style={{
//               backgroundColor: isFormValid ? "#007bff" : "#ccc",
//               color: "#fff",
//               border: "none",
//               borderRadius: "4px",
//               padding: "6px 12px",
//               fontSize: "14px",
//               cursor: isFormValid ? "pointer" : "not-allowed",
//             }}
//           >
//             Submit
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default RequestForm;

import React, { useState, useEffect } from "react";
import RequestDetailForm from "./RequestDetailForm";
import axios from "axios";
import { v4 as uuidv4 } from "uuid"; // For unique keys

const RequestForm = ({ onSubmit, currentRequest }) => {
  const [orgId, setOrgId] = useState(currentRequest?.org_id || "");
  const [requestDate, setRequestDate] = useState(
    currentRequest?.request_date || ""
  );
  const [referenceNumber, setReferenceNumber] = useState(
    currentRequest?.reference_number || ""
  );
  const [details, setDetails] = useState(
    (currentRequest?.details || []).map((detail) => ({
      ...detail,
      key: uuidv4(),
    }))
  );
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrganizations = async () => {
      setLoading(true);
      try {
        const response = await axios.get("/api/organizations");
        setOrganizations(response.data);
        setError("");
      } catch (err) {
        setError("Failed to fetch organizations. Please try again later.");
        console.error("Error fetching organizations:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrganizations();
  }, []);

  const handleAddDetail = () => {
    if (!orgId || !requestDate) {
      alert("Please select an Organization and enter a Request Date first.");
      return;
    }
    const lastDetail = details[details.length - 1];
    if (
      lastDetail &&
      (!lastDetail.trainee_id ||
        !lastDetail.role_id.length ||
        !lastDetail.training_type)
    ) {
      alert("Please complete the last detail before adding a new one.");
      return;
    }
    setDetails([
      ...details,
      {
        key: uuidv4(),
        trainee_id: "",
        role_id: [],
        training_type: "",
        enroll_status: "Pending",
      },
    ]);
  };

  const handleDetailChange = (index, updatedDetail) => {
    const updatedDetails = [...details];
    updatedDetails[index] = updatedDetail;
    setDetails(updatedDetails);
  };

  const handleRemoveDetail = (index) => {
    const updatedDetails = details.filter((_, i) => i !== index);
    setDetails(updatedDetails);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const invalidDetails = details.filter(
      (detail) =>
        !detail.trainee_id ||
        !detail.role_id.length ||
        !detail.training_type ||
        !detail.enroll_status
    );
    if (invalidDetails.length > 0) {
      alert("Please check the request details for missing fields.");
      console.error("Invalid details:", invalidDetails);
      return;
    }
    if (orgId && requestDate && referenceNumber) {
      onSubmit({
        org_id: orgId,
        request_date: requestDate,
        reference_number: referenceNumber,
        details,
      });
    } else {
      alert("Organization, Request Date, and Reference Number are required.");
    }
  };

  const isFormValid =
    orgId &&
    requestDate &&
    referenceNumber &&
    details.every(
      (detail) =>
        detail.trainee_id && detail.role_id.length > 0 && detail.training_type
    );

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        backgroundColor: "#f0f4f8",
      }}
    >
      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {/* Organization Select */}
          <div style={{ flex: "1", maxWidth: "200px" }}>
            <label style={{ fontSize: "14px", fontWeight: "bold" }}>
              Organization:
            </label>
            {loading ? (
              <p>Loading organizations...</p>
            ) : error ? (
              <p style={{ color: "red" }}>{error}</p>
            ) : (
              <select
                value={orgId}
                onChange={(e) => setOrgId(e.target.value)}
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
                <option value="">Select Organization</option>
                {organizations.map((org) => (
                  <option key={org._id} value={org._id}>
                    {org.org_name_eng}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Request Date */}
          <div style={{ flex: "1", maxWidth: "200px" }}>
            <label style={{ fontSize: "14px", fontWeight: "bold" }}>
              Request Date:
            </label>
            <input
              type="date"
              value={requestDate}
              onChange={(e) => setRequestDate(e.target.value)}
              required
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

          {/* Reference Number */}
          <div style={{ flex: "1", maxWidth: "200px" }}>
            <label style={{ fontSize: "14px", fontWeight: "bold" }}>
              Reference Number:
            </label>
            <input
              type="text"
              value={referenceNumber}
              onChange={(e) => setReferenceNumber(e.target.value)}
              required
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
        </div>

        <h4 style={{ marginTop: "20px" }}>Add Requested Trainees</h4>
        {details.map((detail, index) => (
          <RequestDetailForm
            key={detail.key} // Unique key for React rendering
            detail={detail}
            orgId={orgId}
            onChange={(updatedDetail) =>
              handleDetailChange(index, updatedDetail)
            }
            onRemove={() => handleRemoveDetail(index)}
            requestFormStatus={orgId && requestDate && referenceNumber}
            selectedOrgId={orgId} // Pass the selected organization id
          />
        ))}

        <div className="d-flex mt-3" style={{ gap: "10px" }}>
          <button
            type="button"
            onClick={handleAddDetail}
            disabled={!orgId || !requestDate}
            style={{
              backgroundColor: orgId && requestDate ? "#28a745" : "#ccc",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              padding: "6px 12px",
              fontSize: "14px",
              cursor: orgId && requestDate ? "pointer" : "not-allowed",
            }}
          >
            Add Request Detail
          </button>
          <button
            type="submit"
            disabled={!isFormValid}
            style={{
              backgroundColor: isFormValid ? "#007bff" : "#ccc",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              padding: "6px 12px",
              fontSize: "14px",
              cursor: isFormValid ? "pointer" : "not-allowed",
            }}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default RequestForm;
