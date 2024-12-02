// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const UpdateTrainer = ({ currentTrainer, onUpdate, setCurrentTrainer }) => {
//   const [trainer, setTrainer] = useState({
//     first_name: { en: "", am: "" },
//     middle_name: { en: "", am: "" },
//     last_name: { en: "", am: "" },
//     gender: { en: "", am: "" },
//     phone: "",
//     email: "",
//     module_id: [], // Store an array for multiple module selections
//   });
//   const [modules, setModules] = useState([]);

//   useEffect(() => {
//     const fetchModules = async () => {
//       try {
//         const response = await axios.get("/api/modules");
//         setModules(response.data);
//       } catch (error) {
//         console.error("Error fetching modules:", error);
//       }
//     };

//     fetchModules();

//     // Set current trainer data for editing if it exists
//     if (currentTrainer) {
//       setTrainer(currentTrainer);
//     }
//   }, [currentTrainer]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     const keys = name.split(".");

//     if (keys.length > 1) {
//       setTrainer((prev) => ({
//         ...prev,
//         [keys[0]]: {
//           ...prev[keys[0]],
//           [keys[1]]: value,
//         },
//       }));
//     } else {
//       setTrainer((prev) => ({
//         ...prev,
//         [name]: value,
//       }));
//     }
//   };

//   // Handle module selection via checkboxes
//   const handleModuleChange = (e) => {
//     const { value, checked } = e.target;

//     setTrainer((prev) => {
//       const selectedModules = [...prev.module_id];
//       if (checked) {
//         // Add the module ID if the checkbox is checked
//         selectedModules.push(value);
//       } else {
//         // Remove the module ID if the checkbox is unchecked
//         const index = selectedModules.indexOf(value);
//         if (index > -1) {
//           selectedModules.splice(index, 1);
//         }
//       }
//       return { ...prev, module_id: selectedModules };
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       console.log("Updating trainer with data:", trainer); // Log the data before submitting
//       const response = await axios.put(
//         `/api/trainers/${currentTrainer._id}`,
//         trainer
//       );
//       console.log("Response from update:", response.data); // Log the server response

//       // If update is successful, call the onUpdate prop to update the parent component
//       onUpdate(response.data);
//       setCurrentTrainer(null); // Reset current trainer state
//     } catch (error) {
//       console.error("Error updating trainer:", error);
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       style={{
//         display: "flex",
//         flexDirection: "column",
//         gap: "20px",
//         width: "400px",
//         margin: "auto",
//       }}
//     >
//       <h2>Update Trainer</h2>
//       <div
//         style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}
//       >
//         {/* First Name Fields */}
//         <input
//           type="text"
//           name="first_name.en"
//           placeholder="First Name (EN)"
//           value={trainer.first_name.en}
//           onChange={handleChange}
//           required
//           style={{ padding: "8px", fontSize: "16px" }}
//         />
//         <input
//           type="text"
//           name="first_name.am"
//           placeholder="ስም"
//           value={trainer.first_name.am}
//           onChange={handleChange}
//           style={{ padding: "8px", fontSize: "16px" }}
//         />

//         {/* Middle Name Fields */}
//         <input
//           type="text"
//           name="middle_name.en"
//           placeholder="Middle Name (EN)"
//           value={trainer.middle_name.en}
//           onChange={handleChange}
//           style={{ padding: "8px", fontSize: "16px" }}
//         />
//         <input
//           type="text"
//           name="middle_name.am"
//           placeholder="የአባት ስም"
//           value={trainer.middle_name.am}
//           onChange={handleChange}
//           style={{ padding: "8px", fontSize: "16px" }}
//         />

//         {/* Last Name Fields */}
//         <input
//           type="text"
//           name="last_name.en"
//           placeholder="Last Name (EN)"
//           value={trainer.last_name.en}
//           onChange={handleChange}
//           required
//           style={{ padding: "8px", fontSize: "16px" }}
//         />
//         <input
//           type="text"
//           name="last_name.am"
//           placeholder="የአያት ስም"
//           value={trainer.last_name.am}
//           onChange={handleChange}
//           style={{ padding: "8px", fontSize: "16px" }}
//         />

//         {/* Gender Fields */}
//         <select
//           name="gender.en"
//           value={trainer.gender.en}
//           onChange={handleChange}
//           required
//           style={{ padding: "8px", fontSize: "16px" }}
//         >
//           <option value="" disabled>
//             Select Gender (EN)
//           </option>
//           <option value="Male">Male</option>
//           <option value="Female">Female</option>
//         </select>

//         <select
//           name="gender.am"
//           value={trainer.gender.am}
//           onChange={handleChange}
//           required
//           style={{ padding: "8px", fontSize: "16px" }}
//         >
//           <option value="" disabled>
//             ፆታ ይምረጡ
//           </option>
//           <option value="ወንድ">ወንድ</option>
//           <option value="ሴት">ሴት</option>
//         </select>

//         {/* Contact Information */}
//         <input
//           type="text"
//           name="phone"
//           placeholder="Phone"
//           value={trainer.phone}
//           onChange={handleChange}
//           required
//           style={{ padding: "8px", fontSize: "16px" }}
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={trainer.email}
//           onChange={handleChange}
//           required
//           style={{ padding: "8px", fontSize: "16px" }}
//         />
//       </div>

//       {/* Module Selection */}
//       <div style={{ marginTop: "20px" }}>
//         <h3>Select Modules:</h3>
//         {modules.map((module) => (
//           <label
//             key={module._id}
//             style={{ display: "block", marginBottom: "10px" }}
//           >
//             <input
//               type="checkbox"
//               value={module._id}
//               checked={trainer.module_id.includes(module._id)}
//               onChange={handleModuleChange}
//               style={{ marginRight: "10px" }}
//             />
//             {module.module_name}
//           </label>
//         ))}
//       </div>

//       <button
//         type="submit"
//         style={{
//           padding: "10px",
//           backgroundColor: "#4CAF50",
//           color: "white",
//           border: "none",
//           cursor: "pointer",
//           marginTop: "20px",
//         }}
//       >
//         Update Trainer
//       </button>
//     </form>
//   );
// };

// export default UpdateTrainer;
import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateTrainer = ({ currentTrainer, onUpdate, setCurrentTrainer }) => {
  const [trainer, setTrainer] = useState({
    first_name: { en: "", am: "" },
    middle_name: { en: "", am: "" },
    last_name: { en: "", am: "" },
    gender: { en: "", am: "" },
    phone: "",
    email: "",
    module_id: [],
  });
  const [modules, setModules] = useState([]);

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const response = await axios.get("/api/modules");
        setModules(response.data);
      } catch (error) {
        console.error("Error fetching modules:", error);
      }
    };

    fetchModules();

    if (currentTrainer) {
      setTrainer(currentTrainer);
    }
  }, [currentTrainer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const keys = name.split(".");

    if (keys.length > 1) {
      setTrainer((prev) => ({
        ...prev,
        [keys[0]]: {
          ...prev[keys[0]],
          [keys[1]]: value,
        },
      }));
    } else {
      setTrainer((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleModuleChange = (e) => {
    const { value, checked } = e.target;

    setTrainer((prev) => {
      const selectedModules = [...prev.module_id];
      if (checked) {
        selectedModules.push(value);
      } else {
        const index = selectedModules.indexOf(value);
        if (index > -1) {
          selectedModules.splice(index, 1);
        }
      }
      return { ...prev, module_id: selectedModules };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `/api/trainers/${currentTrainer._id}`,
        trainer
      );
      onUpdate(response.data);
      setCurrentTrainer(null);
    } catch (error) {
      console.error("Error updating trainer:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-3">
      <div className="row">
        {/* Input Fields */}
        <div className="col-md-9">
          <div className="row">
            {/* First Name */}
            <div className="col-md-6 form-group mb-3">
              <label htmlFor="first_name.en">First Name (English)</label>
              <input
                type="text"
                id="first_name.en"
                name="first_name.en"
                className="form-control"
                placeholder="Enter First Name (EN)"
                value={trainer.first_name.en}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 form-group mb-3">
              <label htmlFor="first_name.am">First Name (Amharic)</label>
              <input
                type="text"
                id="first_name.am"
                name="first_name.am"
                className="form-control"
                placeholder="ስም"
                value={trainer.first_name.am}
                onChange={handleChange}
              />
            </div>

            {/* Middle Name */}
            <div className="col-md-6 form-group mb-3">
              <label htmlFor="middle_name.en">Middle Name (English)</label>
              <input
                type="text"
                id="middle_name.en"
                name="middle_name.en"
                className="form-control"
                placeholder="Enter Middle Name (EN)"
                value={trainer.middle_name.en}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6 form-group mb-3">
              <label htmlFor="middle_name.am">Middle Name (Amharic)</label>
              <input
                type="text"
                id="middle_name.am"
                name="middle_name.am"
                className="form-control"
                placeholder="የአባት ስም"
                value={trainer.middle_name.am}
                onChange={handleChange}
              />
            </div>

            {/* Last Name */}
            <div className="col-md-6 form-group mb-3">
              <label htmlFor="last_name.en">Last Name (English)</label>
              <input
                type="text"
                id="last_name.en"
                name="last_name.en"
                className="form-control"
                placeholder="Enter Last Name (EN)"
                value={trainer.last_name.en}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 form-group mb-3">
              <label htmlFor="last_name.am">Last Name (Amharic)</label>
              <input
                type="text"
                id="last_name.am"
                name="last_name.am"
                className="form-control"
                placeholder="የአያት ስም"
                value={trainer.last_name.am}
                onChange={handleChange}
              />
            </div>

            {/* Gender */}
            <div className="col-md-6 form-group mb-3">
              <label htmlFor="gender.en">Gender (English)</label>
              <select
                id="gender.en"
                name="gender.en"
                className="form-control"
                value={trainer.gender.en}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select Gender (EN)
                </option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div className="col-md-6 form-group mb-3">
              <label htmlFor="gender.am">Gender (Amharic)</label>
              <select
                id="gender.am"
                name="gender.am"
                className="form-control"
                value={trainer.gender.am}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  ፆታ ይምረጡ
                </option>
                <option value="ወንድ">ወንድ</option>
                <option value="ሴት">ሴት</option>
              </select>
            </div>

            {/* Contact Information */}
            <div className="col-md-6 form-group mb-3">
              <label htmlFor="phone">Phone</label>
              <input
                type="text"
                id="phone"
                name="phone"
                className="form-control"
                placeholder="Enter Phone"
                value={trainer.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 form-group mb-3">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="Enter Email"
                value={trainer.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        {/* Module Selection */}
        <div className="col-md-3">
          <div className="form-group">
            <label>Select Modules</label>
            {modules.map((module) => (
              <div key={module._id} className="form-check">
                <input
                  type="checkbox"
                  id={`module-${module._id}`}
                  value={module._id}
                  className="form-check-input"
                  checked={trainer.module_id.includes(module._id)}
                  onChange={handleModuleChange}
                />
                <label
                  htmlFor={`module-${module._id}`}
                  className="form-check-label"
                >
                  {module.module_name}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-3">
        Update Trainer
      </button>
    </form>
  );
};

export default UpdateTrainer;
