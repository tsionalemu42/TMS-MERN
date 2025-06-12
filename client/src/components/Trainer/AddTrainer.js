import React, { useState, useEffect } from "react";
import axios from "axios";

const AddTrainer = ({ onAdd }) => {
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
  const [loadingModules, setLoadingModules] = useState(true);

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const response = await axios.get("/api/modules");
        setModules(response.data);
      } catch (error) {
        console.error("Error fetching modules:", error);
      } finally {
        setLoadingModules(false);
      }
    };
    fetchModules();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const keys = name.split(".");

    setTrainer((prev) =>
      keys.length > 1
        ? { ...prev, [keys[0]]: { ...prev[keys[0]], [keys[1]]: value } }
        : { ...prev, [name]: value }
    );
  };

  const handleModuleChange = (e) => {
    const { value, checked } = e.target;
    setTrainer((prev) => ({
      ...prev,
      module_id: checked
        ? [...prev.module_id, value]
        : prev.module_id.filter((id) => id !== value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !trainer.first_name.en ||
      !trainer.middle_name.en ||
      !trainer.last_name.en ||
      !trainer.gender.en ||
      !trainer.phone ||
      !trainer.email
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      const response = await axios.post("/api/trainers", trainer);
      onAdd(response.data);
      setTrainer({
        first_name: { en: "", am: "" },
        middle_name: { en: "", am: "" },
        last_name: { en: "", am: "" },
        gender: { en: "", am: "" },
        phone: "",
        email: "",
        module_id: [],
      });
    } catch (error) {
      console.error("Error adding trainer:", error);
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

            {/* Contact */}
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
          <div className="form-group mb-3">
            <label>Select Modules</label>
<<<<<<< HEAD
            {loadingModules ? (
              <p>Loading modules...</p>
            ) : modules.length > 0 ? (
=======
            {modules.length > 0 &&
>>>>>>> cf3c64c359d11d1a675856b531d397e98c7999e3
              modules.map((module) => (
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
<<<<<<< HEAD
                    {module.module_name?.en || "Unnamed Module"}
                  </label>
                </div>
              ))
            ) : (
              <p>No modules available.</p>
            )}
          </div>

          <button type="submit" className="btn btn-primary mt-3">
            Add Trainer
          </button>
        </div>
      </div>
=======
                    {module.module_name.en}
                  </label>
                </div>
              ))}
          </div>
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-3">
        Add Trainer
      </button>
>>>>>>> cf3c64c359d11d1a675856b531d397e98c7999e3
    </form>
  );
};

export default AddTrainer;

// import React, { useState, useEffect } from "react";

// import axios from "axios";

// const AddTrainer = ({ onAdd }) => {
//   const [trainer, setTrainer] = useState({
//     first_name: { en: "", am: "" },
//     middle_name: { en: "", am: "" },
//     last_name: { en: "", am: "" },
//     gender: { en: "", am: "" },
//     phone: "",
//     email: "",
//     module_id: [],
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
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     const keys = name.split(".");

//     setTrainer((prev) =>
//       keys.length > 1
//         ? { ...prev, [keys[0]]: { ...prev[keys[0]], [keys[1]]: value } }
//         : { ...prev, [name]: value }
//     );
//   };

//   const handleModuleChange = (e) => {
//     const { value, checked } = e.target;
//     setTrainer((prev) => ({
//       ...prev,
//       module_id: checked ? [...prev.module_id, value] : prev.module_id.filter((id) => id !== value),
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!trainer.first_name.en || !trainer.middle_name.en || !trainer.last_name.en || !trainer.gender.en || !trainer.phone || !trainer.email) {
//       alert("Please fill all required fields.");
//       return;
//     }

//     try {
//       const response = await axios.post("/api/trainers", trainer);
//       onAdd(response.data);
//       setTrainer({
//         first_name: { en: "", am: "" },
//         middle_name: { en: "", am: "" },
//         last_name: { en: "", am: "" },
//         gender: { en: "", am: "" },
//         phone: "",
//         email: "",
//         module_id: [],
//       });
//     } catch (error) {
//       console.error("Error adding trainer:", error);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-3">
//       <div className="row">
//         {/* Input Fields */}

//         <div className="col-md-9">
//           <div className="row">
//             <div className="col-md-6 form-group mb-3">
//               <label htmlFor="first_name.en">First Name (English)</label>
//               <input
//                 type="text"
//                 id="first_name.en"
//                 name="first_name.en"
//                 className="form-control"
//                 placeholder="Enter First Name (EN)"
//                 value={trainer.first_name.en}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <div className="col-md-6 form-group mb-3">
//               <label htmlFor="first_name.am">First Name (Amharic)</label>
//               <input
//                 type="text"
//                 id="first_name.am"
//                 name="first_name.am"
//                 className="form-control"
//                 placeholder="ስም"
//                 value={trainer.first_name.am}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="col-md-6 form-group mb-3">
//               <label htmlFor="middle_name.en">Middle Name (English)</label>
//               <input
//                 type="text"
//                 id="middle_name.en"
//                 name="middle_name.en"
//                 className="form-control"
//                 placeholder="Enter Middle Name (EN)"
//                 value={trainer.middle_name.en}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="col-md-6 form-group mb-3">
//               <label htmlFor="middle_name.am">Middle Name (Amharic)</label>
//               <input
//                 type="text"
//                 id="middle_name.am"
//                 name="middle_name.am"
//                 className="form-control"
//                 placeholder="የአባት ስም"
//                 value={trainer.middle_name.am}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="col-md-6 form-group mb-3">
//               <label htmlFor="last_name.en">Last Name (English)</label>
//               <input
//                 type="text"
//                 id="last_name.en"
//                 name="last_name.en"
//                 className="form-control"
//                 placeholder="Enter Last Name (EN)"
//                 value={trainer.last_name.en}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <div className="col-md-6 form-group mb-3">
//               <label htmlFor="last_name.am">Last Name (Amharic)</label>
//               <input
//                 type="text"
//                 id="last_name.am"
//                 name="last_name.am"
//                 className="form-control"
//                 placeholder="የአያት ስም"
//                 value={trainer.last_name.am}
//                 onChange={handleChange}
//               />
//             </div>
//             <div className="col-md-6 form-group mb-3">
//               <label htmlFor="gender.en">Gender (English)</label>
//               <select
//                 id="gender.en"
//                 name="gender.en"
//                 className="form-control"
//                 value={trainer.gender.en}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="" disabled>
//                   Select Gender (EN)
//                 </option>
//                 <option value="Male">Male</option>
//                 <option value="Female">Female</option>
//               </select>
//             </div>
//             <div className="col-md-6 form-group mb-3">
//               <label htmlFor="gender.am">Gender (Amharic)</label>
//               <select
//                 id="gender.am"
//                 name="gender.am"
//                 className="form-control"
//                 value={trainer.gender.am}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="" disabled>
//                   ፆታ ይምረጡ
//                 </option>
//                 <option value="ወንድ">ወንድ</option>
//                 <option value="ሴት">ሴት</option>
//               </select>
//             </div>
//             <div className="col-md-6 form-group mb-3">
//               <label htmlFor="phone">Phone</label>
//               <input
//                 type="text"
//                 id="phone"
//                 name="phone"
//                 className="form-control"
//                 placeholder="Enter Phone"
//                 value={trainer.phone}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <div className="col-md-6 form-group mb-3">
//               <label htmlFor="email">Email</label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 className="form-control"
//                 placeholder="Enter Email"
//                 value={trainer.email}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//           </div>
//         </div>

//         {/* Module Selection */}
//         <div className="col-md-3">
//           <div className="form-group mb-3">
//             <label>Select Modules</label>
//             {modules.map((module) => (
//               <div key={module._id} className="form-check">
//                 <input
//                   type="checkbox"
//                   id={`module-${module._id}`}
//                   value={module._id}
//                   className="form-check-input"
//                   checked={trainer.module_id.includes(module._id)}
//                   onChange={handleModuleChange}
//                 />
//                 <label
//                   htmlFor={`module-${module._id}`}
//                   className="form-check-label"
//                 >
//                   {module.module_name.en}
//                 </label>

//               </div>
//             ))
//           ) : null
//         )}
//       </div>

//       <button type="submit" className="btn btn-primary mt-3">Add Trainer</button>
//     </form>
//   );
// };

// export default AddTrainer;