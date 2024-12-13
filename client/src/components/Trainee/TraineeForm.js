// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const TraineeForm = ({ onNext, organization_id = "", phone = "" }) => {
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
//     ifmis_id: "", // New field for IFMIS ID
//     email: "",
//     national_id: "", // National ID included here
//     responsibility: "",
//     description: "",
//   });

//   const [error, setError] = useState("");

//   useEffect(() => {
//     if (phone) {
//       setTrainee((prevTrainee) => ({ ...prevTrainee, phone }));
//     }
//   }, [phone, organization_id]);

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

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const response = await axios.post("/api/trainees", {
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
//         ifmis_id: trainee.ifmis_id, // Send IFMIS ID to backend
//         email: trainee.email,
//         national_id: trainee.national_id, // Send National ID to backend
//         job_detail: [
//           {
//             organization_id: organization_id,
//             responsibility: trainee.responsibility,
//             description: trainee.description,
//           },
//         ],
//       });

//       onNext(response.data);

//       // Reset form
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
//         ifmis_id: "", // Reset IFMIS ID
//         email: "",
//         national_id: "", // Reset National ID
//         responsibility: "",
//         description: "",
//       });
//     } catch (error) {
//       console.error("Error adding trainee:", error);
//       setError("Failed to add trainee. Please try again.");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-3">
//       {/* Personal Information Section */}
//       <legend className="custom-legend">Personal Information</legend>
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
//               placeholder="Enter First Name "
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

//           {/* National ID */}
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="national_id" className="small">
//               National ID
//             </label>
//             <input
//               type="text"
//               id="national_id"
//               name="national_id"
//               className="form-control form-control-sm"
//               placeholder="Enter National ID"
//               value={trainee.national_id}
//               onChange={handleChange}
//             />
//           </div>

//           {/* IFMIS ID */}
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="ifmis_id" className="small">
//               IFMIS ID
//             </label>
//             <input
//               type="text"
//               id="ifmis_id"
//               name="ifmis_id"
//               className="form-control form-control-sm"
//               placeholder="Enter IFMIS ID"
//               value={trainee.ifmis_id}
//               onChange={handleChange}
//             />
//           </div>
//         </div>
//       </fieldset>

//       {/* Contact Information Section */}
//       <legend className="custom-legend">Contact Information</legend>
//       <fieldset className="border p-3 mb-4 custom-fieldset">
//         <div className="row">
//           {/* Phone */}
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="phone" className="small">
//               Phone
//             </label>
//             <input
//               type="text"
//               id="phone"
//               name="phone"
//               className="form-control form-control-sm"
//               placeholder="Enter Phone Number"
//               value={trainee.phone}
//               onChange={handleChange}
//             />
//           </div>
//           {/* Email */}
//           <div className="col-md-4 form-group mb-3">
//             <label htmlFor="email" className="small">
//               Email
//             </label>
//             <input
//               type="email"
//               id="email"
//               name="email"
//               className="form-control form-control-sm"
//               placeholder="Enter Email"
//               value={trainee.email}
//               onChange={handleChange}
//             />
//           </div>
//         </div>
//       </fieldset>

//       {/* Job Details Section */}
//       <legend className="custom-legend">Job Details</legend>
//       <fieldset className="border p-3 mb-4 custom-fieldset">
//         <div className="row">
//           {/* Responsibility */}
//           <div className="col-md-6 form-group mb-3">
//             <label htmlFor="responsibility" className="small">
//               Responsibility
//             </label>
//             <input
//               type="text"
//               id="responsibility"
//               name="responsibility"
//               className="form-control form-control-sm"
//               placeholder="Enter Responsibility"
//               value={trainee.responsibility}
//               onChange={handleChange}
//             />
//           </div>
//           {/* Description */}
//           <div className="col-md-6 form-group mb-3">
//             <label htmlFor="description" className="small">
//               Description (Optional)
//             </label>
//             <input
//               type="text"
//               id="description"
//               name="description"
//               className="form-control form-control-sm"
//               placeholder="Enter Description"
//               value={trainee.description}
//               onChange={handleChange}
//             />
//           </div>
//         </div>
//       </fieldset>

//       {/* Submit Button */}
//       <button type="submit" className="btn btn-primary">
//         Submit
//       </button>
//       {error && <div className="alert alert-danger mt-3">{error}</div>}
//     </form>
//   );
// };

// export default TraineeForm;
import React, { useState, useEffect } from "react";
import axios from "axios";

const TraineeForm = ({ organization_id = "", phone = "" }) => {
  const [trainee, setTrainee] = useState({
    first_name_en: "",
    first_name_am: "",
    middle_name_en: "",
    middle_name_am: "",
    last_name_en: "",
    last_name_am: "",
    gender_en: "",
    gender_am: "",
    phone: phone || "",
    emp_id: "",
    email: "",
    national_id: "",
    responsibility: "",
    description: "",
  });

  const [success, setSuccess] = useState(""); // Success message state

  const [traineeId, setTraineeId] = useState(null); // Holds trainee ID after registration
  const [error, setError] = useState(""); // To store error messages

  useEffect(() => {
    console.log("Received organization_id:", organization_id);
  }, [organization_id]);

  useEffect(() => {
    if (phone) {
      setTrainee((prevTrainee) => ({ ...prevTrainee, phone }));
    }
  }, [phone]);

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

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError(""); // Reset error state

  //   if (!organization_id) {
  //     setError("Organization ID is required.");
  //     return;
  //   }

  //   // Log field values before submitting
  //   console.log("First Name (English):", trainee.first_name_en);
  //   console.log("Middle Name (English):", trainee.middle_name_en);
  //   console.log("Last Name (English):", trainee.last_name_en);
  //   console.log("First Name (Amharic):", trainee.first_name_am);
  //   console.log("Middle Name (Amharic):", trainee.middle_name_am);
  //   console.log("Last Name (Amharic):", trainee.last_name_am);
  //   console.log("Gender (English):", trainee.gender_en);
  //   console.log("Gender (Amharic):", trainee.gender_am);
  //   console.log("Phone Number:", trainee.phone);
  //   console.log("Employee ID:", trainee.emp_id);
  //   console.log("Email:", trainee.email);
  //   console.log("National ID:", trainee.national_id);
  //   console.log("Responsibility:", trainee.responsibility);
  //   console.log("Description:", trainee.description);

  //   try {
  //     const response = await axios.post("/api/trainees", {
  //       first_name_en: trainee.first_name_en,
  //       first_name_am: trainee.first_name_am,
  //       middle_name_en: trainee.middle_name_en,
  //       middle_name_am: trainee.middle_name_am,
  //       last_name_en: trainee.last_name_en,
  //       last_name_am: trainee.last_name_am,
  //       gender_en: trainee.gender_en,
  //       gender_am: trainee.gender_am,
  //       phone: trainee.phone,
  //       emp_id: trainee.emp_id,
  //       email: trainee.email,
  //       national_id: trainee.national_id,
  //       job_detail: [
  //         {
  //           organization_id: organization_id, // Pass the org_id here
  //           responsibility: trainee.responsibility,
  //           description: trainee.description,
  //         },
  //       ],
  //     });

  //     // Success - Reset form and handle success logic
  //     console.log("Trainee successfully created:", response.data);
  //     setTrainee({
  //       first_name_en: "",
  //       first_name_am: "",
  //       middle_name_en: "",
  //       middle_name_am: "",
  //       last_name_en: "",
  //       last_name_am: "",
  //       gender_en: "",
  //       gender_am: "",
  //       phone: "",
  //       emp_id: "",
  //       email: "",
  //       national_id: "",
  //       responsibility: "",
  //       description: "",
  //     });
  //   } catch (error) {
  //     if (error.response) {
  //       console.error("Backend error:", error.response.data);
  //       setError(error.response.data.message || "An error occurred.");
  //     } else {
  //       console.error("Error setting up request:", error);
  //       setError("Failed to submit the form. Please try again.");
  //     }
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Reset error state
    setSuccess(""); // Reset success state

    // Validate required fields
    if (!trainee.phone || !organization_id || !trainee.responsibility) {
      setError(
        "Phone, organization ID, and responsibility are required fields."
      );
      return;
    }

    // Construct payload based on controller requirements
    const payload = {
      organization_id, // Pass organization ID
      trainee: {
        // Wrap trainee data inside a 'trainee' object if required
        ...trainee,
        job_detail: {
          organization_id,
          responsibility: trainee.responsibility,
          description: trainee.description,
        },
      },
    };

    try {
      const response = await axios.post("/api/trainees", payload);

      // Handle success
      setSuccess(
        response.data.message || "Trainee successfully created or updated."
      );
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
        responsibility: "",
        description: "",
      });
    } catch (error) {
      // Handle backend validation errors
      if (error.response && error.response.data) {
        setError(error.response.data.message || "An error occurred.");
      } else {
        setError("Failed to submit the form. Please try again.");
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-3"
      style={{ backgroundColor: "#f0f4f8" }}
    >
      {/* Personal Information Section */}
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
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-control form-control-sm"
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

        {/* Responsibility and Description */}
        <div className="row">
          <div className="col-md-12 form-group mb-3">
            <label htmlFor="responsibility" className="small">
              Responsibility
            </label>
            <textarea
              id="responsibility"
              name="responsibility"
              className="form-control form-control-sm"
              value={trainee.responsibility}
              onChange={handleChange}
              rows="3"
            ></textarea>
          </div>
          <div className="col-md-12 form-group mb-3">
            <label htmlFor="description" className="small">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              className="form-control form-control-sm"
              value={trainee.description}
              onChange={handleChange}
              rows="3"
            ></textarea>
          </div>
        </div>
      </fieldset>

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        className="btn btn-primary btn-block"
        style={{ fontWeight: "bold" }}
      >
        Submit
      </button>
    </form>
  );
};

export default TraineeForm;
