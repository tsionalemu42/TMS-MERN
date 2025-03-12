// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const TraineeForm = ({ organization_id = "", phone = "" }) => {
//   const [trainee, setTrainee] = useState({
//     first_name_en: "",
//     first_name_am: "",
//     middle_name_en: "",
//     middle_name_am: "",
//     last_name_en: "",
//     last_name_am: "",
//     gender_en: "",
//     gender_am: "",
//     phone: phone || "",
//     emp_id: "",
//     email: "",
//     national_id: "",
//   });
//   const [jobDetails, setJobDetails] = useState([
//     { organization_id, responsibility: "", description: "" },
//   ]);
//   const [success, setSuccess] = useState(""); // Success message state
//   const [error, setError] = useState(""); // Error state
//   const [loading, setLoading] = useState(false); // Loading state

//   useEffect(() => {
//     if (phone) {
//       setTrainee((prevTrainee) => ({ ...prevTrainee, phone }));
//     }
//   }, [phone]);

//   useEffect(() => {
//     if (trainee.gender_en === "Male") {
//       setTrainee((prevTrainee) => ({
//         ...prevTrainee,
//         gender_am: "ወንድ",
//       }));
//     } else if (trainee.gender_en === "Female") {
//       setTrainee((prevTrainee) => ({
//         ...prevTrainee,
//         gender_am: "ሴት",
//       }));
//     }
//   }, [trainee.gender_en]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setTrainee({ ...trainee, [name]: value });
//   };

//   const handleJobDetailChange = (index, e) => {
//     const { name, value } = e.target;
//     const newJobDetails = [...jobDetails];
//     newJobDetails[index] = { ...newJobDetails[index], [name]: value };
//     setJobDetails(newJobDetails);
//   };

//   // const handleAddJobDetail = () => {
//   //   setJobDetails([
//   //     ...jobDetails,
//   //     { organization_id: "", responsibility: "", description: "" },
//   //   ]);
//   // };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(""); // Reset error state

//     if (!organization_id) {
//       setError("Organization ID is required.");
//       return;
//     }

//     try {
//       setLoading(true); // Start loading
//       const payload = {
//         first_name_en: trainee.first_name_en,
//         first_name_am: trainee.first_name_am,
//         middle_name_en: trainee.middle_name_en,
//         middle_name_am: trainee.middle_name_am,
//         last_name_en: trainee.last_name_en,
//         last_name_am: trainee.last_name_am,
//         gender_en: trainee.gender_en,
//         gender_am: trainee.gender_am,
//         phone: trainee.phone,
//         emp_id: trainee.emp_id,
//         email: trainee.email,
//         national_id: trainee.national_id,
//         job_detail: jobDetails.map((job) => ({
//           organization_id: job.organization_id,
//           responsibility: job.responsibility,
//           description: job.description,
//         })),
//       };

//       const response = await axios.post("/api/trainees", payload);

//       // Success - Reset form and handle success logic
//       setTrainee({
//         first_name_en: "",
//         first_name_am: "",
//         middle_name_en: "",
//         middle_name_am: "",
//         last_name_en: "",
//         last_name_am: "",
//         gender_en: "",
//         gender_am: "",
//         phone: "",
//         emp_id: "",
//         email: "",
//         national_id: "",
//       });
//       setJobDetails([{ organization_id, responsibility: "", description: "" }]);

//       setSuccess(response.data.message || "Trainee created successfully!");
//     } catch (error) {
//       if (error.response) {
//         setError(error.response.data.message || "An error occurred.");
//       } else {
//         setError("Failed to submit the form. Please try again.");
//       }
//     } finally {
//       setLoading(false); // Stop loading
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="p-3"
//       style={{ backgroundColor: "#f0f4f8" }}
//     >
//       <legend
//         className="custom-legend"
//         style={{ color: "#005b96", fontWeight: "bold" }}
//       >
//         Personal Information
//       </legend>
//       <fieldset className="border p-3 mb-4 custom-fieldset">
//         <div className="row">
//           {/* English Fields - First Row */}
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="first_name_en" className="small">
//               First Name
//             </label>
//             <input
//               type="text"
//               id="first_name_en"
//               name="first_name_en"
//               className="form-control form-control-sm"
//               placeholder="Enter First Name"
//               value={trainee.first_name_en}
//               onChange={handleChange}
//               required
//             />
//           </div>
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="middle_name_en" className="small">
//               Middle Name
//             </label>
//             <input
//               type="text"
//               id="middle_name_en"
//               name="middle_name_en"
//               className="form-control form-control-sm"
//               placeholder="Enter Middle Name"
//               value={trainee.middle_name_en}
//               onChange={handleChange}
//             />
//           </div>
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="last_name_en" className="small">
//               Last Name
//             </label>
//             <input
//               type="text"
//               id="last_name_en"
//               name="last_name_en"
//               className="form-control form-control-sm"
//               placeholder="Enter Last Name"
//               value={trainee.last_name_en}
//               onChange={handleChange}
//             />
//           </div>

//           {/* Amharic Fields - Second Row */}
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="first_name_am" className="small">
//               የመጀመሪያ ስም
//             </label>
//             <input
//               type="text"
//               id="first_name_am"
//               name="first_name_am"
//               className="form-control form-control-sm"
//               placeholder="የመጀመሪያ ስም"
//               value={trainee.first_name_am}
//               onChange={handleChange}
//             />
//           </div>
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="middle_name_am" className="small">
//               የአባት ስም
//             </label>
//             <input
//               type="text"
//               id="middle_name_am"
//               name="middle_name_am"
//               className="form-control form-control-sm"
//               placeholder="የአባት ስም"
//               value={trainee.middle_name_am}
//               onChange={handleChange}
//             />
//           </div>
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="last_name_am" className="small">
//               የአያት ስም
//             </label>
//             <input
//               type="text"
//               id="last_name_am"
//               name="last_name_am"
//               className="form-control form-control-sm"
//               placeholder="የአያት ስም"
//               value={trainee.last_name_am}
//               onChange={handleChange}
//             />
//           </div>

//           {/* Gender Fields */}
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="gender_en" className="small">
//               Gender
//             </label>
//             <select
//               id="gender_en"
//               name="gender_en"
//               className="form-control form-control-sm"
//               value={trainee.gender_en}
//               onChange={handleChange}
//             >
//               <option value="">Select Gender</option>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//             </select>
//           </div>
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="gender_am" className="small">
//               ጾታ
//             </label>
//             <input
//               type="text"
//               id="gender_am"
//               name="gender_am"
//               className="form-control form-control-sm"
//               placeholder="ጾታ"
//               value={trainee.gender_am}
//               readOnly
//             />
//           </div>

//           {/* Phone Number */}
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="phone" className="small">
//               Phone Number
//             </label>
//             <input
//               type="text"
//               id="phone"
//               name="phone"
//               className="form-control form-control-sm"
//               placeholder="Enter Phone Number"
//               value={trainee.phone}
//               onChange={handleChange}
//               required
//             />
//           </div>
//         </div>

//         {/* Additional Fields */}
//         <div className="row">
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="emp_id" className="small">
//               Employee ID
//             </label>
//             <input
//               type="text"
//               id="emp_id"
//               name="emp_id"
//               className="form-control form-control-sm"
//               value={trainee.emp_id}
//               onChange={handleChange}
//             />
//           </div>
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="email" className="small">
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               className="form-control form-control-sm"
//               value={trainee.email}
//               onChange={handleChange}
//             />
//           </div>
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="national_id" className="small">
//               National ID
//             </label>
//             <input
//               type="text"
//               id="national_id"
//               name="national_id"
//               className="form-control form-control-sm"
//               value={trainee.national_id}
//               onChange={handleChange}
//             />
//           </div>
//         </div>
//       </fieldset>

//       {/* Job Details Section */}
//       <legend
//         className="custom-legend"
//         style={{ color: "#005b96", fontWeight: "bold" }}
//       >
//         Job Details
//       </legend>
//       <fieldset className="border p-3 mb-4 custom-fieldset">
//         {jobDetails.map((job, index) => (
//           <div key={index} className="row">
//             <div className="col-md-4 form-group mb-3">
//               <label htmlFor={`responsibility-${index}`} className="small">
//                 Responsibility
//               </label>
//               <input
//                 type="text"
//                 id={`responsibility-${index}`}
//                 name="responsibility"
//                 className="form-control form-control-sm"
//                 value={job.responsibility}
//                 onChange={(e) => handleJobDetailChange(index, e)}
//               />
//             </div>
//             <div className="col-md-4 form-group mb-3">
//               <label htmlFor={`description-${index}`} className="small">
//                 Description
//               </label>
//               <input
//                 type="text"
//                 id={`description-${index}`}
//                 name="description"
//                 className="form-control form-control-sm"
//                 value={job.description}
//                 onChange={(e) => handleJobDetailChange(index, e)}
//               />
//             </div>
//           </div>
//         ))}
//         <div className="form-group"></div>
//       </fieldset>

//       {/* Submit Button */}
//       <div className="form-group">
//         <button type="submit" className="btn btn-primary" disabled={loading}>
//           {loading ? "Saving..." : "Submit"}
//         </button>
//       </div>

//       {/* Success/Error Message */}
//       {success && <div className="alert alert-success">{success}</div>}
//       {error && <div className="alert alert-danger">{error}</div>}
//     </form>
//   );
// };

// export default TraineeForm;

import React, { useState, useEffect } from "react";
import axios from "axios";

const TraineeForm = ({ organization_id = "", onTraineeCreated }) => {
  const [trainee, setTrainee] = useState({
    first_name_en: "",
    first_name_am: "",
    middle_name_en: "",
    middle_name_am: "",
    last_name_en: "",
    last_name_am: "",
    gender_en: "",
    gender_am: "",
    phone: "",
    emp_id: "",
    email: "",
    national_id: "",
  });
  const [jobDetails, setJobDetails] = useState([
    { organization_id, responsibility: "", description: "" },
  ]);
  const [success, setSuccess] = useState(""); // Success message state
  const [error, setError] = useState(""); // Error state
  const [loading, setLoading] = useState(false); // Loading state

  useEffect(() => {
    if (trainee.gender_en === "Male") {
      setTrainee((prevTrainee) => ({
        ...prevTrainee,
        gender_am: "ወንድ",
      }));
    } else if (trainee.gender_en === "Female") {
      setTrainee((prevTrainee) => ({
        ...prevTrainee,
        gender_am: "ሴት",
      }));
    }
  }, [trainee.gender_en]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTrainee({ ...trainee, [name]: value });
  };

  const handleJobDetailChange = (index, e) => {
    const { name, value } = e.target;
    const newJobDetails = [...jobDetails];
    newJobDetails[index] = { ...newJobDetails[index], [name]: value };
    setJobDetails(newJobDetails);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Reset error state

    if (!organization_id) {
      setError("Organization ID is required.");
      return;
    }

    try {
      setLoading(true); // Start loading
      const payload = {
        first_name_en: trainee.first_name_en,
        first_name_am: trainee.first_name_am,
        middle_name_en: trainee.middle_name_en,
        middle_name_am: trainee.middle_name_am,
        last_name_en: trainee.last_name_en,
        last_name_am: trainee.last_name_am,
        gender_en: trainee.gender_en,
        gender_am: trainee.gender_am,
        phone: trainee.phone,
        emp_id: trainee.emp_id,
        email: trainee.email,
        national_id: trainee.national_id,
        job_detail: jobDetails.map((job) => ({
          organization_id: job.organization_id,
          responsibility: job.responsibility,
          description: job.description,
        })),
      };

      const response = await axios.post("/api/trainees", payload);

      // If a new trainee object is returned and onTraineeCreated is provided, call it.
      if (response.data && response.data.data && onTraineeCreated) {
        onTraineeCreated(response.data.data);
      }

      // Reset the form fields after successful submission.
      setTrainee({
        first_name_en: "",
        first_name_am: "",
        middle_name_en: "",
        middle_name_am: "",
        last_name_en: "",
        last_name_am: "",
        gender_en: "",
        gender_am: "",
        phone: "",
        emp_id: "",
        email: "",
        national_id: "",
      });
      setJobDetails([{ organization_id, responsibility: "", description: "" }]);
      setSuccess(response.data.message || "Trainee created successfully!");
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message || "An error occurred.");
      } else {
        setError("Failed to submit the form. Please try again.");
      }
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-3"
      style={{ backgroundColor: "#f0f4f8" }}
    >
      <legend
        className="custom-legend"
        style={{ color: "#005b96", fontWeight: "bold" }}
      >
        Personal Information
      </legend>
      <fieldset className="border p-3 mb-4 custom-fieldset">
        <div className="row">
          {/* English Fields - First Row */}
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="first_name_en" className="small">
              First Name
            </label>
            <input
              type="text"
              id="first_name_en"
              name="first_name_en"
              className="form-control form-control-sm"
              placeholder="Enter First Name"
              value={trainee.first_name_en}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="middle_name_en" className="small">
              Middle Name
            </label>
            <input
              type="text"
              id="middle_name_en"
              name="middle_name_en"
              className="form-control form-control-sm"
              placeholder="Enter Middle Name"
              value={trainee.middle_name_en}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="last_name_en" className="small">
              Last Name
            </label>
            <input
              type="text"
              id="last_name_en"
              name="last_name_en"
              className="form-control form-control-sm"
              placeholder="Enter Last Name"
              value={trainee.last_name_en}
              onChange={handleChange}
            />
          </div>

          {/* Amharic Fields - Second Row */}
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="first_name_am" className="small">
              የመጀመሪያ ስም
            </label>
            <input
              type="text"
              id="first_name_am"
              name="first_name_am"
              className="form-control form-control-sm"
              placeholder="የመጀመሪያ ስም"
              value={trainee.first_name_am}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="middle_name_am" className="small">
              የአባት ስም
            </label>
            <input
              type="text"
              id="middle_name_am"
              name="middle_name_am"
              className="form-control form-control-sm"
              placeholder="የአባት ስም"
              value={trainee.middle_name_am}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="last_name_am" className="small">
              የአያት ስም
            </label>
            <input
              type="text"
              id="last_name_am"
              name="last_name_am"
              className="form-control form-control-sm"
              placeholder="የአያት ስም"
              value={trainee.last_name_am}
              onChange={handleChange}
            />
          </div>

          {/* Gender Fields */}
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="gender_en" className="small">
              Gender
            </label>
            <select
              id="gender_en"
              name="gender_en"
              className="form-control form-control-sm"
              value={trainee.gender_en}
              onChange={handleChange}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="gender_am" className="small">
              ጾታ
            </label>
            <input
              type="text"
              id="gender_am"
              name="gender_am"
              className="form-control form-control-sm"
              placeholder="ጾታ"
              value={trainee.gender_am}
              readOnly
            />
          </div>

          {/* Phone Number */}
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="phone" className="small">
              Phone Number
            </label>
            <input
              type="text"
              id="phone"
              name="phone"
              className="form-control form-control-sm"
              placeholder="Enter Phone Number"
              value={trainee.phone}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Additional Fields */}
        <div className="row">
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="emp_id" className="small">
              Employee ID
            </label>
            <input
              type="text"
              id="emp_id"
              name="emp_id"
              className="form-control form-control-sm"
              value={trainee.emp_id}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="email" className="small">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-control form-control-sm"
              placeholder="Enter Email Address"
              value={trainee.email}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4 form-group mb-3">
            <label htmlFor="national_id" className="small">
              National ID
            </label>
            <input
              type="text"
              id="national_id"
              name="national_id"
              className="form-control form-control-sm"
              value={trainee.national_id}
              onChange={handleChange}
            />
          </div>
        </div>
      </fieldset>

      <legend className="custom-legend">Job Details</legend>
      {jobDetails.map((job, index) => (
        <fieldset key={index} className="border p-3 mb-4 custom-fieldset">
          <div className="row">
            <div className="col-md-4 form-group mb-3">
              <label htmlFor="responsibility" className="small">
                Responsibility
              </label>
              <input
                type="text"
                id="responsibility"
                name="responsibility"
                className="form-control form-control-sm"
                placeholder="Enter Responsibility"
                value={job.responsibility}
                onChange={(e) => handleJobDetailChange(index, e)}
              />
            </div>
            <div className="col-md-4 form-group mb-3">
              <label htmlFor="description" className="small">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                className="form-control form-control-sm"
                placeholder="Enter Description"
                value={job.description}
                onChange={(e) => handleJobDetailChange(index, e)}
              />
            </div>
          </div>
        </fieldset>
      ))}

      {/* Submit and Feedback */}
      <div className="form-group">
        {loading ? (
          <button type="submit" className="btn btn-primary" disabled>
            Submitting...
          </button>
        ) : (
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        )}
      </div>

      {success && (
        <div className="alert alert-success mt-3" role="alert">
          {success}
        </div>
      )}

      {error && (
        <div className="alert alert-danger mt-3" role="alert">
          {error}
        </div>
      )}
    </form>
  );
};

export default TraineeForm;

