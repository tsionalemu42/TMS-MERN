import React, { useState } from "react";
import axios from "axios";

const AddTrainee = ({ onNext }) => {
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
    email: "",
    national_id: "",
    organization_id: "",
    responsibility: "",
    description: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTrainee({ ...trainee, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous error

    try {
      // Send trainee data including gender in both English and Amharic
      const response = await axios.post("/api/trainees", {
        first_name: { en: trainee.first_name_en, am: trainee.first_name_am },
        middle_name: { en: trainee.middle_name_en, am: trainee.middle_name_am },
        last_name: { en: trainee.last_name_en, am: trainee.last_name_am },
        gender: { en: trainee.gender_en, am: trainee.gender_am },
        phone: trainee.phone,
        email: trainee.email,
        national_id: trainee.national_id,
        job_detail: [],
      });

      // Pass the entire trainee data (including _id) to onNext
      onNext(response.data);

      // Reset form after submission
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
        email: "",
        national_id: "",
        organization_id: "",
        responsibility: "",
        description: "",
      });
    } catch (error) {
      console.error("Error adding trainee:", error);
      setError("Failed to add trainee. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="first_name_en"
        value={trainee.first_name_en}
        onChange={handleChange}
        placeholder="First Name (English)"
        required
      />
      <input
        type="text"
        name="first_name_am"
        value={trainee.first_name_am}
        onChange={handleChange}
        placeholder="First Name (Amharic)"
        required
      />
      <input
        type="text"
        name="middle_name_en"
        value={trainee.middle_name_en}
        onChange={handleChange}
        placeholder="Middle Name (English)"
      />
      <input
        type="text"
        name="middle_name_am"
        value={trainee.middle_name_am}
        onChange={handleChange}
        placeholder="Middle Name (Amharic)"
      />
      <input
        type="text"
        name="last_name_en"
        value={trainee.last_name_en}
        onChange={handleChange}
        placeholder="Last Name (English)"
        required
      />
      <input
        type="text"
        name="last_name_am"
        value={trainee.last_name_am}
        onChange={handleChange}
        placeholder="Last Name (Amharic)"
        required
      />
      
      <select
        name="gender_en"
        value={trainee.gender_en}
        onChange={handleChange}
        required
      >
        <option value="">Gender (English)</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>
      
      <select
        name="gender_am"
        value={trainee.gender_am}
        onChange={handleChange}
        required
      >
        <option value="">Gender (Amharic)</option>
        <option value="አቶ">አቶ</option>
        <option value="ወይቤት">ወይቤት</option>
      </select>
      
      <input
        type="text"
        name="phone"
        value={trainee.phone}
        onChange={handleChange}
        placeholder="Phone"
        required
      />
      <input
        type="email"
        name="email"
        value={trainee.email}
        onChange={handleChange}
        placeholder="Email"
        required
      />
      <input
        type="text"
        name="national_id"
        value={trainee.national_id}
        onChange={handleChange}
        placeholder="National ID"
        required
      />
      <button type="submit" disabled={!trainee.first_name_en || !trainee.phone}>
        Next
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
};

export default AddTrainee;
