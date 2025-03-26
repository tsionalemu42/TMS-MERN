// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const UpdateTrainee = ({ currentTrainee, onUpdate, setCurrentTrainee }) => {
//     //const [trainee, setTrainee] = useState({
//     const [traineeData, setTraineeData] = useState({
//         first_name: { en: '', am: '' },
//         middle_name: { en: '', am: '' },
//         last_name: { en: '', am: '' },
//         gender: { en: '', am: '' },
//         phone: '',
//         email: '',
//         national_id: ''
//     });

//     useEffect(() => {
//         if (currentTrainee) {
//             setTraineeData(currentTrainee);
//         }
//     }, [currentTrainee]);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         if (name.includes('.')) {
//             const [key, subKey] = name.split('.');
//             setTraineeData((prev) => ({
//                 ...prev,
//                 [key]: { ...prev[key], [subKey]: value },
//             }));
//         } else {
//             setTraineeData((prev) => ({ ...prev, [name]: value }));
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {

//             await axios.patch(`/api/trainees/${currentTrainee._id}`, traineeData);
//             onUpdate(currentTrainee._id, traineeData);
//             setCurrentTrainee(null);
//         } catch (error) {
//             console.error('Error updating trainee:', error);
//         }
//     };

//     return (
//         <form onSubmit={handleSubmit}>
//             <input
//                 type="text"
//                 name="first_name.en"
//                 placeholder="First Name (English)"
//                 onChange={handleChange}
//                 required
//             />
//             <input
//                 type="text"
//                 name="middle_name.en"
//                 placeholder="Middle Name (English)"

//                 value={traineeData.middle_name.en}
//                 onChange={handleChange}
//                 required
//             />
//              <input
//                 type="text"
//                 name="last_name.en"
//                 placeholder="Last Name (English)"
//                 value={traineeData.last_name.en}
//                 onChange={handleChange}
//                 required
//             />
//              {/* Dropdown for Gender (English) */}
//              <select name="gender.en" value={traineeData.gender.en} onChange={handleChange} required>
//                 <option value="" disabled>Select Gender</option>
//                 <option value="M">Male</option>
//                 <option value="F">Female</option>
//             </select><br></br>
//             <input
//                 type="text"
//                 name="first_name.am"
//                 placeholder="First Name (Amharic)"
//                 value={traineeData.first_name.am}
//                 onChange={handleChange}
//                 required
//             />
//             <input
//                 type="text"

//                 name="middle_name.am"
//                 placeholder="Middle Name (Amharic)"
//                 value={traineeData.middle_name.am}
//                 onChange={handleChange}
//                 required
//             />
//             <input
//                 type="text"
//                 name="last_name.am"
//                 placeholder="Last Name"
//                 value={traineeData.last_name.am}
//                 onChange={handleChange}
//                 required
//             />
            
//            {/* Dropdown for Gender (Amharic) */}
//             <select name="gender.am" value={traineeData.gender.am} onChange={handleChange} required>
//                 <option value="" disabled>ፆታ ይምረጡ</option>
//                 <option value="ወ">ወንድ</option>
//                 <option value="ሴ">ሴት</option>
//             </select><br></br>
//             <input
//                 type="text"
//                 name="phone"
//                 placeholder="Phone"
//                 value={traineeData.phone}
//                 onChange={handleChange}
//                 required
//             />
//             <input
//                 type="email"
//                 name="email"
//                 placeholder="Email"
//                 value={traineeData.email}
//                 onChange={handleChange}
//                 required
//             />
//             <input
//                 type="text"
//                 name="national_id"
//                 placeholder="National ID"
//                 value={traineeData.national_id}
//                 onChange={handleChange}
//                 required
//             />
//             <button type="submit">Update Trainee</button>
//         </form>
//     );
// };

// export default UpdateTrainee;
import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateTrainee = ({ currentTrainee, onUpdate, setCurrentTrainee }) => {
    const [trainee, setTrainee] = useState({
      first_name: { en: "", am: "" },
      middle_name: { en: "", am: "" },
      last_name: { en: "", am: "" },
      gender: { en: "", am: "" },
      phone: "",
      email: "",
      national_id: "",
      job_detail: [{ organization_id: "", responsibility: "", description: "" }],
    });
  
    useEffect(() => {
      if (currentTrainee) {
        setTrainee(currentTrainee);
      }
    }, [currentTrainee]);
  
    const handleChange = (e) => {
      const { name, value } = e.target;
      const keys = name.split(".");
  
      if (keys.length > 1) {
        setTrainee((prev) => ({
          ...prev,
          [keys[0]]: {
            ...prev[keys[0]],
            [keys[1]]: value,
          },
        }));
      } else {
        setTrainee((prev) => ({
          ...prev,
          [name]: value,
        }));
      }
    };
  
    // Handle job detail changes
    const handleJobDetailChange = (index, field, value) => {
      setTrainee((prev) => {
        const updatedJobDetail = [...prev.job_detail];
        updatedJobDetail[index] = { ...updatedJobDetail[index], [field]: value };
        return { ...prev, job_detail: updatedJobDetail };
      });
    };
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const response = await axios.put(`/api/trainees/${currentTrainee._id}`, trainee);
        onUpdate(response.data); // Send updated trainee back to parent
      } catch (error) {
        console.error("Error updating trainee:", error);
      }
    };

  return (
    <form onSubmit={handleSubmit} className="p-3">
      <div className="row">
        <div className="col-md-6 form-group mb-3">
          <label>First Name (English)</label>
          <input type="text" name="first_name.en" className="form-control" value={trainee.first_name.en} onChange={handleChange} required />
        </div>
        <div className="col-md-6 form-group mb-3">
          <label>First Name (Amharic)</label>
          <input type="text" name="first_name.am" className="form-control" value={trainee.first_name.am} onChange={handleChange} />
        </div>

        <div className="col-md-6 form-group mb-3">
          <label>Middle Name (English)</label>
          <input type="text" name="middle_name.en" className="form-control" value={trainee.middle_name.en} onChange={handleChange} required />
        </div>
        <div className="col-md-6 form-group mb-3">
          <label>Middle Name (Amharic)</label>
          <input type="text" name="middle_name.am" className="form-control" value={trainee.middle_name.am} onChange={handleChange} />
        </div>

        <div className="col-md-6 form-group mb-3">
          <label>Last Name (English)</label>
          <input type="text" name="last_name.en" className="form-control" value={trainee.last_name.en} onChange={handleChange} required />
        </div>
        <div className="col-md-6 form-group mb-3">
          <label>Last Name (Amharic)</label>
          <input type="text" name="last_name.am" className="form-control" value={trainee.last_name.am} onChange={handleChange} />
        </div>

        <div className="col-md-6 form-group mb-3">
          <label>Gender (English)</label>
          <select name="gender.en" className="form-control" value={trainee.gender.en} onChange={handleChange} required>
            <option value="" disabled>Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
        <div className="col-md-6 form-group mb-3">
          <label>Gender (Amharic)</label>
          <select name="gender.am" className="form-control" value={trainee.gender.am} onChange={handleChange} required>
            <option value="" disabled>ፆታ ይምረጡ</option>
            <option value="ወንድ">ወንድ</option>
            <option value="ሴት">ሴት</option>
          </select>
        </div>

        <div className="col-md-6 form-group mb-3">
          <label>Phone</label>
          <input type="text" name="phone" className="form-control" value={trainee.phone} onChange={handleChange} required />
        </div>
        <div className="col-md-6 form-group mb-3">
          <label>Email</label>
          <input type="email" name="email" className="form-control" value={trainee.email} onChange={handleChange} required />
        </div>

        <div className="col-md-6 form-group mb-3">
          <label>National ID</label>
          <input type="text" name="national_id" className="form-control" value={trainee.national_id} onChange={handleChange} required />
        </div>
        {/* Job Detail Fields */}
        <div className="col-md-6 form-group mb-3">
          <label>Organization</label>
          <input 
    type="text" 
    className="form-control" 
    value={trainee.job_detail[0].organization_id ? trainee.job_detail[0].organization_id.org_name_am : ''} 
    onChange={(e) => handleJobDetailChange(0, "organization_id", e.target.value)} 
    required 
  />
        </div>
        <div className="col-md-6 form-group mb-3">
          <label>Responsibility</label>
          <input type="text" className="form-control" value={trainee.job_detail[0].responsibility} onChange={(e) => handleJobDetailChange(0, "responsibility", e.target.value)} />
        </div>
        <div className="col-md-12 form-group mb-3">
          <label>Description</label>
          <textarea className="form-control" value={trainee.job_detail[0].description} onChange={(e) => handleJobDetailChange(0, "description", e.target.value)} />
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-3">Update Trainee</button>
    </form>
  );
};

export default UpdateTrainee;
