// import React, { useState } from "react";
// import axios from "axios";

// const AddOrganization = ({ onAdd }) => {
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

//     // Append the prefix +251 to the phone number
//     const payload = {
//       ...orgData,
//       focal_person: {
//         ...orgData.focal_person,
//         phone: `+251${orgData.focal_person.phone}`,
//       },
//     };

//     try {
//       const response = await axios.post("/api/organizations", payload);
//       onAdd(response.data); // Pass the newly added organization data to the parent
//       setOrgData({
//         segment: "",
//         org_name_eng: "",
//         org_name_am: "",
//         focal_person: { fullname: "", phone: "" },
//         location: "",
//       });
//       setErrors({
//         phone: "",
//         org_name_eng: "",
//         segment: "",
//       });
//     } catch (error) {
//       if (error.response && error.response.data.errors) {
//         const { errors } = error.response.data;

//         setErrors((prev) => ({
//           ...prev,
//           org_name_eng: errors.org_name_eng || "",
//           segment: errors.segment || "",
//         }));
//       } else {
//         console.error("Error adding organization:", error);
//       }
//     }
//   };
  
//    return (
//     <form onSubmit={handleSubmit} className="p-3">
//       <div className="row">
//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="org_name_eng">Organization Name</label>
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
//           {errors.org_name_eng && (
//             <div className="invalid-feedback">{errors.org_name_eng}</div>
//           )}
//         </div>

//         <div className="col-md-6 form-group mb-3">
//           <label htmlFor="org_name_am">የመስሪያ ቤቱ ስም</label>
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
//           <div className="input-group">
//             <span className="input-group-text" id="phone-prefix">
//               +251
//             </span>
//             <input
//               type="text"
//               id="focal_person.phone"
//               name="focal_person.phone"
//               className={`form-control ${errors.phone ? "is-invalid" : ""}`}
//               placeholder="Enter Phone (9 digits)"
//               value={orgData.focal_person.phone}
//               onChange={handleChange}
//               aria-describedby="phone-prefix"
//               required
//             />
//             {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
//           </div>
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
//             type="number"
//             id="segment"
//             name="segment"
//             className={`form-control ${errors.segment ? "is-invalid" : ""}`}
//             placeholder="Enter Segment"
//             value={orgData.segment}
//             onChange={handleChange}
//             required
//           />
//           {errors.segment && (
//             <div className="invalid-feedback">{errors.segment}</div>
//           )}
//         </div>
//       </div>

//       <div className="d-flex justify-content-between">
//         <button type="submit" className="btn btn-primary">
//           Add Organization
//         </button>
       
//       </div>
//     </form>
//   );
// };

// export default AddOrganization;
import React, { useState } from "react";
import axios from "axios";

const AddOrganization = ({ onAdd }) => {
  const [orgData, setOrgData] = useState({
    segment: "",
    org_name_eng: "",
    org_name_am: "",
    focal_person: { fullname: "", phone: "" },
    location: "",
  });

  const [errors, setErrors] = useState({
    org_name_eng: "",
    segment: "",
    phone: "",
  });

  const [showForm, setShowForm] = useState(false); // Controls visibility of the form

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "segment") {
      setOrgData((prev) => ({ ...prev, segment: value }));
      setErrors((prev) => ({ ...prev, segment: "" })); // Clear errors
    } else if (name.includes("focal_person")) {
      const key = name.split(".")[1];
      setOrgData((prev) => ({
        ...prev,
        focal_person: { ...prev.focal_person, [key]: value },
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

    if (orgData.focal_person.phone.length !== 9) {
      setErrors((prev) => ({
        ...prev,
        phone: "Phone number must be exactly 9 digits.",
      }));
      return;
    }

    // Append the prefix +251 to the phone number
    const payload = {
      ...orgData,
      focal_person: {
        ...orgData.focal_person,
        phone: `+251${orgData.focal_person.phone}`,
      },
    };

    try {
      const response = await axios.post("/api/organizations", payload);
      onAdd(response.data); // Pass the newly added organization data to the parent
      setOrgData({
        segment: "",
        org_name_eng: "",
        org_name_am: "",
        focal_person: { fullname: "", phone: "" },
        location: "",
      });
      setErrors({
        phone: "",
        org_name_eng: "",
        segment: "",
      });
      setShowForm(false); // Hide form after successful submission
    } catch (error) {
      if (error.response && error.response.data.errors) {
        const { errors } = error.response.data;

        setErrors((prev) => ({
          ...prev,
          org_name_eng: errors.org_name_eng || "",
          segment: errors.segment || "",
        }));
      } else {
        console.error("Error adding organization:", error);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false); // Hide the form when cancel is clicked
    setOrgData({
      segment: "",
      org_name_eng: "",
      org_name_am: "",
      focal_person: { fullname: "", phone: "" },
      location: "",
    });
    setErrors({
      phone: "",
      org_name_eng: "",
      segment: "",
    });
  };

  return (
    <div>
      {!showForm ? (
        <button
          className="btn btn-primary"
          onClick={() => setShowForm(true)}
        >
          Add Organization
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="p-3">
          <div className="row">
            <div className="col-md-6 form-group mb-3">
              <label htmlFor="org_name_eng">Organization Name</label>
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
              {errors.org_name_eng && (
                <div className="invalid-feedback">{errors.org_name_eng}</div>
              )}
            </div>

            <div className="col-md-6 form-group mb-3">
              <label htmlFor="org_name_am">የመስሪያ ቤቱ ስም</label>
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
              <div className="input-group">
                <span className="input-group-text" id="phone-prefix">
                  +251
                </span>
                <input
                  type="text"
                  id="focal_person.phone"
                  name="focal_person.phone"
                  className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                  placeholder="Enter Phone (9 digits)"
                  value={orgData.focal_person.phone}
                  onChange={handleChange}
                  aria-describedby="phone-prefix"
                  required
                />
                {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
              </div>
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
                type="number"
                id="segment"
                name="segment"
                className={`form-control ${errors.segment ? "is-invalid" : ""}`}
                placeholder="Enter Segment"
                value={orgData.segment}
                onChange={handleChange}
                required
              />
              {errors.segment && (
                <div className="invalid-feedback">{errors.segment}</div>
              )}
            </div>
          </div>

          <div className="d-flex justify-content-between">
            <button type="submit" className="btn btn-primary">
              Add Organization
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AddOrganization;
