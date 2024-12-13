// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const UpdateOrganization = ({ currentOrganization, onUpdate, setCurrentOrganization }) => {
//   const [orgData, setOrgData] = useState({
//     segment: "",
//     org_name_eng: "",
//     org_name_am: "",
//     focal_person: { fullname: "", phone: "" },
//     location: "",
//   });

//   useEffect(() => {
//     if (currentOrganization) {
//       setOrgData(currentOrganization);
//     }
//   }, [currentOrganization]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if (name.includes("focal_person")) {
//       const key = name.split(".")[1];
//       setOrgData((prev) => ({
//         ...prev,
//         focal_person: { ...prev.focal_person, [key]: value },
//       }));
//     } else {
//       setOrgData((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.put(`/api/organizations/${currentOrganization._id}`, orgData);
//       onUpdate(currentOrganization._id, orgData);
//       setCurrentOrganization(null); // Clear the current organization after update
//     } catch (error) {
//       console.error("Error updating organization:", error);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-3">
//       <div className="row">
//         {/* Left Column */}
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="org_name_eng">Organization Name (English)</label>
//           <input
//             type="text"
//             id="org_name_eng"
//             name="org_name_eng"
//             className="form-control"
//             placeholder="Enter Organization Name"
//             value={orgData.org_name_eng}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         {/* Right Column */}
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="org_name_am">Organization Name (Amharic)</label>
//           <input
//             type="text"
//             id="org_name_am"
//             name="org_name_am"
//             className="form-control"
//             placeholder="የመስሪያ ቤቱ ስም"
//             value={orgData.org_name_am}
//             onChange={handleChange}
//             required
//           />
//         </div>
//       </div>

//       <div className="row">
//         {/* Left Column */}
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="focal_person.fullname">Contact Person Name</label>
//           <input
//             type="text"
//             id="focal_person.fullname"
//             name="focal_person.fullname"
//             className="form-control"
//             placeholder="Enter Contact Person Name"
//             value={orgData.focal_person.fullname}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         {/* Right Column */}
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="focal_person.phone">Contact Person Phone</label>
//           <input
//             type="text"
//             id="focal_person.phone"
//             name="focal_person.phone"
//             className="form-control"
//             placeholder="Enter Contact Person Phone"
//             value={orgData.focal_person.phone}
//             onChange={handleChange}
//             required
//           />
//         </div>
//       </div>

//       <div className="row">
//         {/* Left Column */}
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="location">Organization Address</label>
//           <input
//             type="text"
//             id="location"
//             name="location"
//             className="form-control"
//             placeholder="Enter Organization Address"
//             value={orgData.location}
//             onChange={handleChange}
//             required
//           />
//         </div>
//       </div>

//       {/* Segment Field at the End */}
//       <div className="form-group mb-3">
//         <label htmlFor="segment">Segment</label>
//         <input
//           type="text"
//           id="segment"
//           name="segment"
//           className="form-control"
//           placeholder="Enter Segment"
//           value={orgData.segment}
//           onChange={handleChange}
//           required
//         />
//       </div>

//       <div>
//         <button type="submit" className="btn btn-primary">
//           Update Organization
//         </button>
//       </div>
//     </form>
//   );
// };

// export default UpdateOrganization;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const UpdateOrganization = ({ currentOrganization, onUpdate, setCurrentOrganization }) => {
//   const [orgData, setOrgData] = useState({
//     segment: "",
//     org_name_eng: "",
//     org_name_am: "",
//     focal_person: { fullname: "", phone: "" },
//     location: "",
//   });

//   const [errors, setErrors] = useState({
//     org_name_eng: "",
//     segment: "",
//     phone: "",
//   });

//   useEffect(() => {
//     if (currentOrganization) {
//       setOrgData(currentOrganization);
//     }
//   }, [currentOrganization]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "segment") {
//       setOrgData((prev) => ({ ...prev, segment: value }));
//       setErrors((prev) => ({ ...prev, segment: "" })); // Clear errors
//     } else if (name.includes("focal_person")) {
//       const key = name.split(".")[1];
//       setOrgData((prev) => ({
//         ...prev,
//         focal_person: { ...prev.focal_person, [key]: value },
//       }));
//       if (key === "phone" && errors.phone) {
//         setErrors((prev) => ({ ...prev, phone: "" })); // Clear phone errors
//       }
//     } else {
//       setOrgData((prev) => ({ ...prev, [name]: value }));
//       if (name === "org_name_eng" && errors.org_name_eng) {
//         setErrors((prev) => ({ ...prev, org_name_eng: "" })); // Clear name errors
//       }
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (orgData.focal_person.phone.length !== 9) {
//       setErrors((prev) => ({
//         ...prev,
//         phone: "Phone number must be exactly 9 digits.",
//       }));
//       return;
//     }

//     try {
//       const response = await axios.put(`/api/organizations/${currentOrganization._id}`, orgData);
//       onUpdate(currentOrganization._id, response.data); // Update parent state
//       setCurrentOrganization(null); // Clear form
//     } catch (error) {
//       if (error.response && error.response.data.errors) {
//         const { errors } = error.response.data;
//         setErrors((prev) => ({
//           ...prev,
//           org_name_eng: errors.org_name_eng || "",
//           segment: errors.segment || "",
//           phone: errors.phone || "",
//         }));
//       } else {
//         console.error("Error updating organization:", error);
//       }
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-3">
//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="org_name_eng">Organization Name (English)</label>
//           <input
//             type="text"
//             id="org_name_eng"
//             name="org_name_eng"
//             className={`form-control ${errors.org_name_eng ? "is-invalid" : ""}`}
//             placeholder="Enter Organization Name"
//             value={orgData.org_name_eng}
//             onChange={handleChange}
//             required
//           />
//           {errors.org_name_eng && <div className="invalid-feedback">{errors.org_name_eng}</div>}
//         </div>

//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="org_name_am">Organization Name (Amharic)</label>
//           <input
//             type="text"
//             id="org_name_am"
//             name="org_name_am"
//             className="form-control"
//             placeholder="የመስሪያ ቤቱ ስም"
//             value={orgData.org_name_am}
//             onChange={handleChange}
//             required
//           />
//         </div>
//       </div>

//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="focal_person.fullname">Contact Person Name</label>
//           <input
//             type="text"
//             id="focal_person.fullname"
//             name="focal_person.fullname"
//             className="form-control"
//             placeholder="Enter Contact Person Name"
//             value={orgData.focal_person.fullname}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="focal_person.phone">Contact Person Phone</label>
//           <input
//             type="text"
//             id="focal_person.phone"
//             name="focal_person.phone"
//             className={`form-control ${errors.phone ? "is-invalid" : ""}`}
//             placeholder="Enter Phone (9 digits)"
//             value={orgData.focal_person.phone}
//             onChange={handleChange}
//             required
//           />
//           {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
//         </div>
//       </div>

//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="location">Organization Address</label>
//           <input
//             type="text"
//             id="location"
//             name="location"
//             className="form-control"
//             placeholder="Enter Organization Address"
//             value={orgData.location}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="segment">Segment</label>
//           <input
//             type="text"
//             id="segment"
//             name="segment"
//             className={`form-control ${errors.segment ? "is-invalid" : ""}`}
//             placeholder="Enter Segment"
//             value={orgData.segment}
//             onChange={handleChange}
//             required
//           />
//           {errors.segment && <div className="invalid-feedback">{errors.segment}</div>}
//         </div>
//       </div>

//       <div>
//         <button type="submit" className="btn btn-primary">Update Organization</button>
//       </div>
//     </form>
//   );
// };

// export default UpdateOrganization;

import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateOrganization = ({ currentOrganization, onUpdate, setCurrentOrganization}) => {
  const [orgData, setOrgData] = useState({
    segment: "",
    org_name_eng: "",
    org_name_am: "",
    focal_person: { fullname: "", phone: "+251" },
    location: "",
  });

  const [errors, setErrors] = useState({
    org_name_eng: "",
    segment: "",
    phone: "",
  });

  useEffect(() => {
    if (currentOrganization) {
      // Ensure the phone number includes "+251" prefix
      const updatedOrgData = {
        ...currentOrganization,
        focal_person: {
          ...currentOrganization.focal_person,
          phone: currentOrganization.focal_person.phone.startsWith("+251")
            ? currentOrganization.focal_person.phone
            : `+251${currentOrganization.focal_person.phone}`,
        },
      };
      setOrgData(updatedOrgData);
    }
  }, [currentOrganization]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "segment") {
      setOrgData((prev) => ({ ...prev, segment: value }));
      setErrors((prev) => ({ ...prev, segment: "" })); // Clear errors
    } else if (name.includes("focal_person")) {
      const key = name.split(".")[1];

      setOrgData((prev) => ({
        ...prev,
        focal_person: {
          ...prev.focal_person,
          [key]:
            key === "phone"
              ? // Update the phone number with the "+251" prefix
                value.startsWith("+251")
                ? value
                : `+251${value.replace(/^(\+251|0)/, "")}`
              : value,
        },
      }));

      if (key === "phone" && errors.phone) {
        setErrors((prev) => ({ ...prev, phone: "" })); // Clear phone errors
      }
    } else {
      setOrgData((prev) => ({ ...prev, [name]: value }));
      if (name === "org_name_eng" && errors.org_name_eng) {
        setErrors((prev) => ({ ...prev, org_name_eng: "" })); // Clear name errors
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const phoneWithoutPrefix = orgData.focal_person.phone.replace("+251", "");
    if (phoneWithoutPrefix.length !== 9 || isNaN(phoneWithoutPrefix)) {
      setErrors((prev) => ({
        ...prev,
        phone: "Phone number must be 9 digits after the '+251' prefix.",
      }));
      return;
    }

    try {
      const response = await axios.put(`/api/organizations/${currentOrganization._id}`, orgData);
      onUpdate(currentOrganization._id, response.data); // Update parent state
      setCurrentOrganization(null); // Clear form
    } catch (error) {
      if (error.response && error.response.data.errors) {
        const { errors } = error.response.data;
        setErrors((prev) => ({
          ...prev,
          org_name_eng: errors.org_name_eng || "",
          segment: errors.segment || "",
          phone: errors.phone || "",
        }));
      } else {
        console.error("Error updating organization:", error);
      }
    }
  };
  const handleCancel = () => {
    setCurrentOrganization(null);
};

  return (
    <form onSubmit={handleSubmit} className="p-3">
      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="org_name_eng">Organization Name (English)</label>
          <input
            type="text"
            id="org_name_eng"
            name="org_name_eng"
            className={`form-control ${errors.org_name_eng ? "is-invalid" : ""}`}
            placeholder="Enter Organization Name"
            value={orgData.org_name_eng}
            onChange={handleChange}
            required
          />
          {errors.org_name_eng && <div className="invalid-feedback">{errors.org_name_eng}</div>}
        </div>

        <div className="col-md-6 form-group mb-3">
          <label htmlFor="org_name_am">Organization Name (Amharic)</label>
          <input
            type="text"
            id="org_name_am"
            name="org_name_am"
            className="form-control"
            placeholder="የመስሪያ ቤቱ ስም"
            value={orgData.org_name_am}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="focal_person.fullname">Contact Person Name</label>
          <input
            type="text"
            id="focal_person.fullname"
            name="focal_person.fullname"
            className="form-control"
            placeholder="Enter Contact Person Name"
            value={orgData.focal_person.fullname}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6 form-group mb-3">
          <label htmlFor="focal_person.phone">Contact Person Phone</label>
          <input
            type="text"
            id="focal_person.phone"
            name="focal_person.phone"
            className={`form-control ${errors.phone ? "is-invalid" : ""}`}
            placeholder="Enter Phone (9 digits)"
            value={orgData.focal_person.phone}
            onChange={handleChange}
            required
          />
          {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label htmlFor="location">Organization Address</label>
          <input
            type="text"
            id="location"
            name="location"
            className="form-control"
            placeholder="Enter Organization Address"
            value={orgData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6 form-group mb-3">
          <label htmlFor="segment">Segment</label>
          <input
            type="text"
            id="segment"
            name="segment"
            className={`form-control ${errors.segment ? "is-invalid" : ""}`}
            placeholder="Enter Segment"
            value={orgData.segment}
            onChange={handleChange}
            required
          />
          {errors.segment && <div className="invalid-feedback">{errors.segment}</div>}
        </div>
      </div>
       <div className="d-flex justify-content-between">
                        <button type="submit" className="btn btn-primary">
                        Update Organization                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    </div>

    </form>
  );
};

export default UpdateOrganization;
