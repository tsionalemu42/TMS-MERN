import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";

const ModuleList = ({ modules, onEditClick, onRefresh }) => {
  const [filter, setFilter] = useState(""); // Filter input state
  const [filteredModules, setFilteredModules] = useState(modules); // Filtered list state

  useEffect(() => {
    // Update filtered modules whenever modules or filter changes
    setFilteredModules(
      modules.filter((module) => {
        if (
          !module.module_name ||
          !module.module_name.en ||
          !module.module_name.am
        )
          return false;
        return (
          module.module_name.en.toLowerCase().includes(filter.toLowerCase()) ||
          module.module_name.am.toLowerCase().includes(filter.toLowerCase())
        );
      })
    );
  }, [modules, filter]);

  const handleDelete = async (moduleId) => {
    try {
      // Fetch all roles to check module assignments
      const rolesResponse = await axios.get("/api/roles");
      const roles = rolesResponse.data;

      // Check if the module is assigned to any role
      const isAssigned = roles.some((role) =>
        role.module_ids.includes(moduleId)
      );

      if (isAssigned) {
        // Show an alert if the module is assigned to any role
        alert(
          `This module is assigned to one or more roles and cannot be deleted. 
          Please unassign it from all roles before attempting to delete.`
        );
        return;
      }

      // Confirm deletion for unassigned modules
      if (
        window.confirm(
          "Are you sure you want to delete this unassigned module?"
        )
      ) {
        await axios.delete(`/api/modules/${moduleId}`);
        // alert("Module deleted successfully.");
        onRefresh(); // Refresh the list after deletion
      }
    } catch (error) {
      console.error("Error deleting module:", error);
      alert("An error occurred while attempting to delete the module.");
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
            <th style={{ width: "20%" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredModules.length === 0 ? (
            <tr>
              <td colSpan="3" className="text-center text-muted">
                No modules match the filter.
              </td>
            </tr>
          ) : (
            filteredModules.map((module, index) => (
              <tr key={module._id}>
                <td>{index + 1}</td>
                <td>
                  {module.module_name
                    ? `${module.module_name.en} (${module.module_name.am})`
                    : "N/A"}
                </td>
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
                    onClick={() => handleDelete(module._id)}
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
