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
      module_id: checked ? [...prev.module_id, value] : prev.module_id.filter((id) => id !== value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!trainer.first_name.en || !trainer.middle_name.en || !trainer.last_name.en || !trainer.gender.en || !trainer.phone || !trainer.email) {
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
        {Object.keys(trainer).map((key) =>
          typeof trainer[key] === "object" ? (
            Object.keys(trainer[key]).map((subKey) => (
              <div key={`${key}.${subKey}`} className="col-md-6 form-group mb-3">
                <label htmlFor={`${key}.${subKey}`}>{key} ({subKey})</label>
                <input type="text" id={`${key}.${subKey}`} name={`${key}.${subKey}`} className="form-control" value={trainer[key][subKey]} onChange={handleChange} required />
              </div>
            ))
          ) : null
        )}
      </div>

      <button type="submit" className="btn btn-primary mt-3">Add Trainer</button>
    </form>
  );
};

export default AddTrainer;
