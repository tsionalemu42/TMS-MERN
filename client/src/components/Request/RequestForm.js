// import React, { useState, useEffect } from "react";
// import RequestDetailForm from "./RequestDetailForm";
// import axios from "axios";

// const RequestForm = ({ onSubmit, currentRequest }) => {
//   const [orgId, setOrgId] = useState(currentRequest?.org_id || "");
//   const [requestDate, setRequestDate] = useState(currentRequest?.request_date || "");
//   const [referenceNumber, setReferenceNumber] = useState(currentRequest?.reference_number || "");
//   const [details, setDetails] = useState(currentRequest?.details || []);
//   const [organizations, setOrganizations] = useState([]);

//   // Fetch the list of organizations
//   useEffect(() => {
//     const fetchOrganizations = async () => {
//       try {
//         const response = await axios.get("/api/organizations");
//         setOrganizations(response.data);
//       } catch (error) {
//         console.error("Error fetching organizations:", error);
//       }
//     };
//     fetchOrganizations();
//   }, []);

//   const handleAddDetail = () => {
//     setDetails([
//       ...details,
//       {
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

//     const formattedDetails = details
//       .map((detail) => {
//         if (
//           !detail.trainee_id ||
//           !detail.role_id.length ||
//           !detail.training_type ||
//           !detail.enroll_status
//         ) {
//           console.error("Missing required fields in detail:", detail);
//           return null;
//         }
//         return {
//           trainee_id: detail.trainee_id, // Ensure trainee_id is included
//           role_id: detail.role_id,
//           training_type: detail.training_type,
//           enroll_status: detail.enroll_status,
//         };
//       })
//       .filter(Boolean); // Filter out any null values

//     console.log("Formatted Request Data:", {
//       org_id: orgId,
//       request_date: requestDate,
//       reference_number: referenceNumber,
//       details: formattedDetails,
//     });

//     if (
//       formattedDetails.length > 0 &&
//       orgId &&
//       requestDate &&
//       referenceNumber
//     ) {
//       onSubmit({
//         org_id: orgId,
//         request_date: requestDate,
//         reference_number: referenceNumber,
//         details: formattedDetails,
//       });
//     } else {
//       alert("There was an issue with the request details.");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>{currentRequest ? "Update Request" : "Add Request"}</h2>

//       <label>Organization:</label>
//       <select value={orgId} onChange={(e) => setOrgId(e.target.value)} required>
//         <option value="">Select Organization</option>
//         {organizations.map((org) => (
//           <option key={org._id} value={org._id}>
//             {org.org_name_eng}
//           </option>
//         ))}
//       </select>

//       <label>Request Date:</label>
//       <input
//         type="date"
//         value={requestDate}
//         onChange={(e) => setRequestDate(e.target.value)}
//         required
//       />

//       <label>Reference Number:</label>
//       <input
//         type="text"
//         value={referenceNumber}
//         onChange={(e) => setReferenceNumber(e.target.value)}
//         required
//       />

//       <h3>Request Details</h3>
//       {details.map((detail, index) => (
//         <div key={index}>
//           <RequestDetailForm
//             detail={detail}
//             onChange={(updatedDetail) => handleDetailChange(index, updatedDetail)}
//             onRemove={() => handleRemoveDetail(index)}
//           />
//         </div>
//       ))}

//       <button type="button" onClick={handleAddDetail}>
//         Add Request Detail
//       </button>
//       <button type="submit">Submit</button>
//     </form>
//   );
// };

// export default RequestForm;


import React, { useState, useEffect } from "react";
import RequestDetailForm from "./RequestDetailForm";
import axios from "axios";

const RequestForm = ({ onSubmit, currentRequest }) => {
  const [orgId, setOrgId] = useState(currentRequest?.org_id || "");
  const [requestDate, setRequestDate] = useState(currentRequest?.request_date || "");
  const [referenceNumber, setReferenceNumber] = useState(currentRequest?.reference_number || "");
  const [details, setDetails] = useState(currentRequest?.details || []);
  const [organizations, setOrganizations] = useState([]);

  // Fetch the list of organizations
  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        const response = await axios.get("/api/organizations");
        setOrganizations(response.data);
      } catch (error) {
        console.error("Error fetching organizations:", error);
      }
    };
    fetchOrganizations();
  }, []);

  const handleAddDetail = () => {
    setDetails([
      ...details,
      {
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

    const formattedDetails = details
      .map((detail) => {
        if (
          !detail.trainee_id ||
          !detail.role_id.length ||
          !detail.training_type ||
          !detail.enroll_status
        ) {
          console.error("Missing required fields in detail:", detail);
          return null;
        }
        return {
          trainee_id: detail.trainee_id,
          role_id: detail.role_id,
          training_type: detail.training_type,
          enroll_status: detail.enroll_status,
        };
      })
      .filter(Boolean); // Filter out any null values

    console.log("Formatted Request Data:", {
      org_id: orgId,
      request_date: requestDate,
      reference_number: referenceNumber,
      details: formattedDetails,
    });

    if (
      formattedDetails.length > 0 &&
      orgId &&
      requestDate &&
      referenceNumber
    ) {
      onSubmit({
        org_id: orgId,
        request_date: requestDate,
        reference_number: referenceNumber,
        details: formattedDetails,
      });
    } else {
      alert("There was an issue with the request details.");
    }
  };

  return (
    <div className="card p-4">
      {/* <h3 className="mb-4">{currentRequest ? "Update Request" : "Add Request"}</h3> */}
      <h3 className="mb-4">Add Request</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Organization:</label>
          <select 
            className="form-control" 
            value={orgId} 
            onChange={(e) => setOrgId(e.target.value)} 
            required
          >
            <option value="">Select Organization</option>
            {organizations.map((org) => (
              <option key={org._id} value={org._id}>
                {org.org_name_eng}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Request Date:</label>
          <input
            type="date"
            className="form-control"
            value={requestDate}
            onChange={(e) => setRequestDate(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Reference Number:</label>
          <input
            type="text"
            className="form-control"
            value={referenceNumber}
            onChange={(e) => setReferenceNumber(e.target.value)}
            required
          />
        </div>

        <h4 className="mt-4">Add Requested Trainees</h4>
        {details.map((detail, index) => (
          <div key={index}>
            <RequestDetailForm
              detail={detail}
              onChange={(updatedDetail) => handleDetailChange(index, updatedDetail)}
              onRemove={() => handleRemoveDetail(index)}
            />
          </div>
        ))}

        <button 
          type="button" 
          className="btn btn-success mt-3 me-3" 
          onClick={handleAddDetail}
        >
          Add Request Detail
        </button>
        <button type="submit" className="btn btn-primary mt-3">
          Submit
        </button>
      </form>
    </div>
  );
};

export default RequestForm;
