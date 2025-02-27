// import React, { useState, useEffect } from "react";
// import RequestDetailForm from "./RequestDetailForm";
// import DatePicker from "../Utils/DatePicker";

// import axios from "axios";
// import { v4 as uuidv4 } from "uuid"; // For unique keys

// import EthiopianDatePicker from "../Utils/EthiopianDatePicker";
// import { toEthiopian, toGregorian } from "ethiopian-date";

// const RequestForm = ({ onSubmit, currentRequest }) => {
//   const [orgId, setOrgId] = useState(currentRequest?.org_id || "");
//   const [requestDateEc, setRequestDateEc] = useState(
//     currentRequest?.request_date_ec || ""
//   );
//   const [requestDateGc, setRequestDateGc] = useState(
//     currentRequest?.request_date_gc || ""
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

//   const [selectedDate, setSelectedDate] = useState(null); // Move state to top-level
//   const handleDateSelect = (dates) => {
//     setSelectedDate(dates.ethiopian);
//   };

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
//     if (!(orgId && (requestDateEc || requestDateGc))) {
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

//     if (orgId && (requestDateEc || requestDateGc) && referenceNumber) {
//       onSubmit({
//         org_id: orgId,
//         request_date_ec: requestDateEc,
//         request_date_gc: requestDateGc,
//         reference_number: referenceNumber,
//         details,
//       });
//     } else {
//       alert("Organization, Request Date, and Reference Number are required.");
//     }
//   };

//   // Calendar conversion
//   // const CalendarSwitcher = () => {
//   //   const [selectedDate, setSelectedDate] = useState(new Date());

//   // Convert Gregorian to Ethiopian
//   // const getEthiopianDate = () => {
//   //   const [year, month, day] = toEthiopian(
//   //     selectedDate.getFullYear(),
//   //     selectedDate.getMonth() + 1,
//   //     selectedDate.getDate()
//   //   );
//   //   return `${year}-${month}-${day}`;
//   // };

//   // // Convert Ethiopian to Gregorian
//   // const handleEthiopianChange = (e) => {
//   //   const [year, month, day] = e.target.value.split("-").map(Number);
//   //   const [gYear, gMonth, gDay] = toGregorian(year, month, day);
//   //   setSelectedDate(new Date(gYear, gMonth - 1, gDay));
//   // };

//   // };

//   const isFormValid =
//     orgId &&
//     (requestDateEc || requestDateGc) &&
//     details.length > 0 && // Ensure at least one detail entry exists
//     details.every(
//       (detail) =>
//         detail.trainee_id && detail.role_id.length > 0 && detail.training_type
//     );

//   // Remove referenceNumber from isFormValid condition

//   const [ethiopianDate, setEthiopianDate] = useState("");
//   const [gregorianDate, setGregorianDate] = useState("");

//   const handleEthiopianDateChange = (dateEC) => {
//     const [eDay, eMonth, eYear] = dateEC.ethiopian.split("/");
//     const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(
//       eMonth
//     ).padStart(2, "0")}/${eYear}`;

//     // alert(dateEC.ethiopian + " " + formattedEthiopianDate);
//     setRequestDateEc(formattedEthiopianDate);
//     setEthiopianDate(formattedEthiopianDate);

//     const [month, day, year] = dateEC.gregorian.split("/");
//     const formattedGregorianDate = `${year}-${month.padStart(
//       2,
//       "0"
//     )}-${day.padStart(2, "0")}`;

//     setRequestDateGc(formattedGregorianDate);

//     // Update the state
//     setGregorianDate(formattedGregorianDate);
//   };

//   const handleGregorianDateChange = (e) => {
//     // alert(e.target.value);
//     const dateGC = e.target.value; // Format: YYYY-MM-DD

//     setRequestDateGc(dateGC);

//     // Update Gregorian date state
//     setGregorianDate(dateGC);

//     // Convert Gregorian date to Ethiopian date
//     const [gYear, gMonth, gDay] = dateGC.split("-");
//     // const { year: eYear, month: eMonth, day: eDay } = toEthiopian(
//     //   Number(gYear),
//     //   Number(gMonth),
//     //   Number(gDay)
//     // );
//     const [eYear, eMonth, eDay] = toEthiopian(
//       Number(gYear),
//       Number(gMonth),
//       Number(gDay)
//     );
//     // alert("gDay "+Number(gDay)+" gMonth "+Number(gMonth)+" gYear "+Number(gYear))
//     // alert("daye "+daye+" monthe "+monthe+" yeare "+yeare)
//     // alert("eDay "+eDay+" eMonth "+eMonth+" eYear "+eYear)

//     // const [year, month, day] = toEthiopian(today.getFullYear(), today.getMonth() + 1, today.getDate());

//     // Format Ethiopian date as "dd/mm/yyyy"
//     const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(
//       eMonth
//     ).padStart(2, "0")}/${eYear}`;

//     setRequestDateEc(formattedEthiopianDate);

//     // alert(formattedEthiopianDate)
//     // Update Ethiopian date state
//     setEthiopianDate(formattedEthiopianDate);
//   };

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
//           <div style={{ flex: "1", maxWidth: "500px" }}>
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
//                 <option value="" disabled hidden style={{ color: "gray" }}>
//                   {" "}
//                   -- Select Organization --
//                 </option>
//                 {organizations.map((org) => (
//                   <option key={org._id} value={org._id}>
//                     {org.org_name_eng}
//                   </option>
//                 ))}
//               </select>
//             )}
//           </div>

//           {/* Request Date EC */}
//           <div style={{ flex: "1", maxWidth: "170px" }}>
//             <span
//               style={{
//                 fontSize: "14px",
//                 fontWeight: "bold",
//                 marginBottom: "20px",
//               }}
//             >
//               Request Date EC:
//             </span>

//             <EthiopianDatePicker
//               // key={ethiopianDate}
//               value={ethiopianDate}
//               // onSelect={{handleDateSelect}}
//               onSelect={handleEthiopianDateChange}
//               inputStyle={{ width: "170px", padding: "5px" }}
//               calendarStyle={{
//                 width: "100%",
//                 padding: "6px",
//                 borderRadius: "4px",
//                 border: "1px solid #ccc",
//                 marginTop: "5px",
//                 fontSize: "13px",
//               }}
//             />
//           </div>

//           {/* Request Date GC */}
//           <div style={{ flex: "1", maxWidth: "200px" }}>
//             <label style={{ fontSize: "14px", fontWeight: "bold" }}>
//               Request Date GC:
//             </label>
//             <input
//               type="date"
//               id="gregorian-input"
//               // value={requestDate}
//               // onChange={(e) => setRequestDate(e.target.value)}
//               value={gregorianDate}
//               onChange={handleGregorianDateChange}
//               // onChange={handleGregorianDateChange}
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
//             requestFormStatus={
//               orgId && requestDateEc && requestDateGc && referenceNumber
//             }
//             selectedOrgId={orgId} // Pass the selected organization id
//           />
//         ))}

//         <div className="d-flex mt-3" style={{ gap: "10px" }}>
//           <button
//             type="button"
//             onClick={handleAddDetail}
//             disabled={!orgId || !requestDateGc}
//             style={{
//               backgroundColor: orgId && requestDateGc ? "#28a745" : "#ccc",
//               color: "#fff",
//               border: "none",
//               borderRadius: "4px",
//               padding: "6px 12px",
//               fontSize: "14px",
//               cursor: orgId && requestDateGc ? "pointer" : "not-allowed",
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
// // export default CalendarSwitcher;

import React, { useState, useEffect } from "react";
import RequestDetailForm from "./RequestDetailForm";
import DatePicker from "../Utils/DatePicker";
import axios from "axios";
import { v4 as uuidv4 } from "uuid"; // For unique keys
import EthiopianDatePicker from "../Utils/EthiopianDatePicker";
import { toEthiopian, toGregorian } from "ethiopian-date";

const RequestForm = ({ onSubmit, currentRequest }) => {
  const [orgId, setOrgId] = useState(currentRequest?.org_id || "");
  const [requestDateEc, setRequestDateEc] = useState(
    currentRequest?.request_date_ec || ""
  );
  const [requestDateGc, setRequestDateGc] = useState(
    currentRequest?.request_date_gc || ""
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
  const [successMessage, setSuccessMessage] = useState(""); // Success message state

  const [selectedDate, setSelectedDate] = useState(null);
  const handleDateSelect = (dates) => {
    setSelectedDate(dates.ethiopian);
  };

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
    if (!(orgId && (requestDateEc || requestDateGc))) {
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

  const handleSubmit = async (e) => {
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

    if (!(orgId && (requestDateEc || requestDateGc) && referenceNumber)) {
      alert("Organization, Request Date, and Reference Number are required.");
      return;
    }

    const payload = {
      org_id: orgId,
      request_date_ec: requestDateEc,
      request_date_gc: requestDateGc,
      reference_number: referenceNumber,
      details,
    };

    try {
      if (currentRequest && currentRequest._id) {
        // Update existing request (PUT)
        await axios.put(`/api/requests/${currentRequest._id}`, payload);
        setSuccessMessage("Request updated successfully!");
      } else {
        // Create new request (POST)
        await axios.post("/api/requests", payload);
        setSuccessMessage("Request submitted successfully!");
      }
      // Clear form fields
      setOrgId("");
      setRequestDateEc("");
      setRequestDateGc("");
      setReferenceNumber("");
      setDetails([]);
      // Hide success message after 3 seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      console.error("Error submitting request", error);
      alert("Error submitting request, please try again.");
    }
  };

  const isFormValid =
    orgId &&
    (requestDateEc || requestDateGc) &&
    details.length > 0 &&
    details.every(
      (detail) =>
        detail.trainee_id && detail.role_id.length > 0 && detail.training_type
    );

  const [ethiopianDate, setEthiopianDate] = useState("");
  const [gregorianDate, setGregorianDate] = useState("");

  const handleEthiopianDateChange = (dateEC) => {
    const [eDay, eMonth, eYear] = dateEC.ethiopian.split("/");
    const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(
      eMonth
    ).padStart(2, "0")}/${eYear}`;

    setRequestDateEc(formattedEthiopianDate);
    setEthiopianDate(formattedEthiopianDate);

    const [month, day, year] = dateEC.gregorian.split("/");
    const formattedGregorianDate = `${year}-${month.padStart(
      2,
      "0"
    )}-${day.padStart(2, "0")}`;

    setRequestDateGc(formattedGregorianDate);
    setGregorianDate(formattedGregorianDate);
  };

  const handleGregorianDateChange = (e) => {
    
    const dateGC = e.target.value; // Format: YYYY-MM-DD
    // alert(dateGC);
      setRequestDateGc(dateGC);

      // Update Gregorian date state
      setGregorianDate(dateGC);

    // If any day is selected from gregorian datepicker
    if (dateGC) {
      // Convert Gregorian date to Ethiopian date
      const [gYear, gMonth, gDay] = dateGC.split("-");
      // const { year: eYear, month: eMonth, day: eDay } = toEthiopian(
      //   Number(gYear),
      //   Number(gMonth),
      //   Number(gDay)
      // );
      const [ eYear, eMonth, eDay ] = toEthiopian(
        Number(gYear),
        Number(gMonth),
        Number(gDay)
      );
      // alert("gDay "+Number(gDay)+" gMonth "+Number(gMonth)+" gYear "+Number(gYear))
      // alert("daye "+daye+" monthe "+monthe+" yeare "+yeare)
      // alert("eDay "+eDay+" eMonth "+eMonth+" eYear "+eYear)

      // const [year, month, day] = toEthiopian(today.getFullYear(), today.getMonth() + 1, today.getDate());
      
      // Format Ethiopian date as "dd/mm/yyyy"
      const formattedEthiopianDate = `${String(eDay).padStart(2, "0")}/${String(eMonth).padStart(2, "0")}/${eYear}`;

      setRequestDateEc(formattedEthiopianDate);

      // alert(formattedEthiopianDate)
      // Update Ethiopian date state
      setEthiopianDate(formattedEthiopianDate);

    } else {
      // If clear button is selected from gregorian calendar
      // setRequestDateEc("dd/mm/yyyy");
      // setEthiopianDate("dd/mm/yyyy");
    }

  };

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
          <div style={{ flex: "1", maxWidth: "500px" }}>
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
                <option value="" disabled hidden style={{ color: "gray" }}>
                  -- Select Organization --
                </option>
                {organizations.map((org) => (
                  <option key={org._id} value={org._id}>
                    {org.org_name_eng}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Request Date EC */}
          <div style={{ flex: "1", maxWidth: "170px" }}>
            <span
              style={{
                fontSize: "14px",
                fontWeight: "bold",
                marginBottom: "20px",
              }}
            >
              Request Date EC:
            </span>
            <EthiopianDatePicker
              value={ethiopianDate}
              onSelect={handleEthiopianDateChange}
              inputStyle={{ width: "170px", padding: "5px" }}
              calendarStyle={{
                width: "100%",
                padding: "6px",
                borderRadius: "4px",
                border: "1px solid #ccc",
                marginTop: "5px",
                fontSize: "13px",
              }}
            />
          </div>

          {/* Request Date GC */}
          <div style={{ flex: "1", maxWidth: "200px" }}>
            <label style={{ fontSize: "14px", fontWeight: "bold" }}>
              Request Date GC:
            </label>
            <input
              type="date"
              id="gregorian-input"
              value={gregorianDate}
              onChange={handleGregorianDateChange}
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
            requestFormStatus={
              orgId && requestDateEc && requestDateGc && referenceNumber
            }
            selectedOrgId={orgId}
          />
        ))}

        <div className="d-flex mt-3" style={{ gap: "10px" }}>
          <button
            type="button"
            onClick={handleAddDetail}
            disabled={!orgId || !requestDateGc}
            style={{
              backgroundColor: orgId && requestDateGc ? "#28a745" : "#ccc",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              padding: "6px 12px",
              fontSize: "14px",
              cursor: orgId && requestDateGc ? "pointer" : "not-allowed",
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
      {successMessage && (
        <div
          style={{
            marginTop: "15px",
            padding: "10px",
            backgroundColor: "#d4edda",
            color: "#155724",
            borderRadius: "4px",
          }}
        >
          {successMessage}
        </div>
      )}
    </div>
  );
};

export default RequestForm;



// export default CalendarSwitcher;
