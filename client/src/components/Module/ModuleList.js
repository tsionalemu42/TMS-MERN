import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";

const ModuleList = ({ modules, onEditClick, onRefresh }) => {
  const [filter, setFilter] = useState(""); // State for the filter input

  // Filtered modules based on the input
  const filteredModules = modules.filter((module) =>
    module.module_name.toLowerCase().includes(filter.toLowerCase())
  );

  const handleDelete = async (moduleId) => {
    try {
      if (window.confirm("Are you sure you want to delete this module?")) {
        await axios.delete(`/api/modules/${moduleId}`); // Adjust the endpoint to match your backend
        onRefresh(); // Refresh the module list after deletion
      }
    } catch (error) {
      console.error("Error deleting module:", error);
    }
  };

  return (
    <div className="card-body">
      <table className="table table-bordered table-striped">
        <thead className="bg-primary text-white">
          <tr>
            <th style={{ width: "10%" }}>#</th>
            <th>
              Module
              <input
                type="text"
                className="form-control form-control-sm mt-2"
                placeholder="Filter modules"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </th>
            <th style={{ width: "20%" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredModules.length === 0 ? (
            <tr>
              <td colSpan="3" className="text-center text-muted">
                No modules match the filter
              </td>
            </tr>
          ) : (
            filteredModules.map((module, index) => (
              <tr key={module._id}>
                <td>{index + 1}</td>
                <td>{module.module_name}</td>
                <td>
                  <FaEdit
                    className="text-primary me-3"
                    style={{ cursor: "pointer" }}
                    title="Edit Module"
                    onClick={() => onEditClick(module)}
                  />
                  <FaTrash
                    className="text-danger"
                    style={{ cursor: "pointer" }}
                    title="Delete Module"
                    onClick={() => handleDelete(module._id)} // Call the delete handler
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ModuleList;
