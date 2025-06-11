import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";

const OrganizationList = ({ organizations, onEditClick, onRefresh }) => {
  const [filter, setFilter] = useState(""); // State for filtering organizations

  // Filtered organizations based on the input
  const filteredOrganizations = organizations.filter((org) =>
    org.org_name_en && org.org_name_en.toLowerCase().includes(filter.toLowerCase()) // Check for undefined
);

  // Handle delete action
  const handleDelete = async (organizationId) => {
    try {
      if (
        window.confirm("Are you sure you want to delete this organization?")
      ) {
        await axios.delete(`/api/organizations/${organizationId}`); // Adjust the endpoint as needed
        onRefresh(); // Refresh the organization list after deletion
        alert('Organization deleted successfully');
      }
    } catch (error) {
      console.error("Error deleting organization:", error);
    }
  };

  return (
    <div className="card-body">
      <table className="table table-bordered table-striped">
        <thead className="bg-primary text-white">
          <tr>
            <th style={{ width: "5%" }}>#</th>
            <th>
              Organization Name
              <input
                type="text"
                className="form-control form-control-sm mt-2"
                placeholder="Filter organizations"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </th>
            <th>የመስሪያ ቤቱ ስም</th>
            <th>Segment</th>
            <th>Contact Person Name</th>
            <th>Contact Phone</th>
            <th>Address of Organization</th>
            <th style={{ width: "15%" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrganizations.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center text-muted">
                No organizations match the filter
              </td>
            </tr>
          ) : (
            filteredOrganizations.map((org, index) => (
              <tr key={org._id}>
                <td>{index + 1}</td>
                <td>{org.org_name_en}</td>
                <td>{org.org_name_am}</td>
                <td>{org.segment}</td>
                <td>{org.focal_person.fullname}</td>
                <td>{org.focal_person.phone}</td>
                <td>{org.location}</td>
                <td>
                  <FaEdit
                    className="text-primary me-3"
                    style={{ cursor: "pointer" }}
                    title="Edit Organization"
                    onClick={() => onEditClick(org)}
                  />
                  <FaTrash
                    className="text-danger"
                    style={{ cursor: "pointer" }}
                    title="Delete Organization"
                    onClick={() => handleDelete(org._id)} // Call the delete handler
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

export default OrganizationList;

