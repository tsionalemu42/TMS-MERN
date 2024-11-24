import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateModule = ({ currentModule, onUpdate, setCurrentModule }) => {
  const [moduleName, setModuleName] = useState("");

  // Update the `moduleName` state when `currentModule` changes
  useEffect(() => {
    if (currentModule) {
      setModuleName(currentModule.module_name || "");
    }
  }, [currentModule]);

  const handleUpdate = async (e) => {
    e.preventDefault(); // Prevent default form submission
    if (!moduleName.trim()) return; // Avoid empty submissions

    try {
      await axios.patch(`/api/modules/${currentModule._id}`, {
        module_name: moduleName,
      });
      onUpdate(currentModule._id, moduleName); // Notify the parent component
      setModuleName(""); // Clear input field
      setCurrentModule(null); // Reset the current module
    } catch (error) {
      console.error("Error updating module:", error);
    }
  };

  return (
    <form onSubmit={handleUpdate} className="d-flex align-items-center gap-2">
      <input
        type="text"
        className="form-control"
        placeholder="Enter Module Name"
        value={moduleName}
        onChange={(e) => setModuleName(e.target.value)}
        required
      />
      <button type="submit" className="btn btn-primary">
        Update
      </button>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => setCurrentModule(null)}
      >
        Cancel
      </button>
    </form>
  );
};

export default UpdateModule;
