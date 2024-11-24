import React, { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";
import { Table, Button, InputGroup, FormControl } from "react-bootstrap";

const TrainerList = ({ trainers, onEditClick, onRefresh }) => {
  const [filter, setFilter] = useState(""); // State for filtering trainers
  const [modules, setModules] = useState([]);

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const response = await axios.get("/api/modules"); // Replace with your actual endpoint
        setModules(response.data);
      } catch (error) {
        console.error("Error fetching modules:", error);
      }
    };

    fetchModules();
  }, []);

  const getModuleNames = (moduleIds) => {
    if (!moduleIds || moduleIds.length === 0) return "No Modules";
    const moduleNames = moduleIds.map((id) => {
      const module = modules.find((mod) => mod._id === id);
      return module ? module.module_name : "Unknown Module";
    });
    return moduleNames.join(", ");
  };

  // Filter trainers based on the filter value
  const filteredTrainers = trainers.filter(
    (trainer) =>
      trainer.first_name.en.toLowerCase().includes(filter.toLowerCase()) ||
      trainer.middle_name.en.toLowerCase().includes(filter.toLowerCase()) ||
      trainer.last_name.en.toLowerCase().includes(filter.toLowerCase())
  );

  // Handle delete action
  const handleDelete = async (trainerId) => {
    try {
      if (window.confirm("Are you sure you want to delete this trainer?")) {
        await axios.delete(`/api/trainers/${trainerId}`); // Adjust the endpoint as needed
        onRefresh(); // Refresh the trainer list after deletion
      }
    } catch (error) {
      console.error("Error deleting trainer:", error);
    }
  };

  return (
    <div className="card-body">
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Trainer List</h2>
      <InputGroup className="mb-3" style={{ maxWidth: "400px", margin: "0 auto" }}>
        <FormControl
          type="text"
          placeholder="Search Trainers"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </InputGroup>
      <Table striped bordered hover responsive>
        <thead className="bg-primary text-white">
          <tr>
            <th>#</th>
            <th>First Name (EN)</th>
            <th>Middle Name (EN)</th>
            <th>Last Name (EN)</th>
            <th>First Name (AM)</th>
            <th>Middle Name (AM)</th>
            <th>Last Name (AM)</th>
            <th>Gender (EN)</th>
            <th>Gender (AM)</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Modules</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTrainers.length === 0 ? (
            <tr>
              <td colSpan="13" className="text-center text-muted">
                No trainers match the filter
              </td>
            </tr>
          ) : (
            filteredTrainers.map((trainer, index) => (
              <tr key={trainer._id}>
                <td>{index + 1}</td>
                <td>{trainer.first_name.en}</td>
                <td>{trainer.middle_name.en}</td>
                <td>{trainer.last_name.en}</td>
                <td>{trainer.first_name.am}</td>
                <td>{trainer.middle_name.am}</td>
                <td>{trainer.last_name.am}</td>
                <td>{trainer.gender.en}</td>
                <td>{trainer.gender.am}</td>
                <td>{trainer.phone}</td>
                <td>{trainer.email}</td>
                <td>{getModuleNames(trainer.module_id)}</td>
                <td>
                  <FaEdit
                    className="text-primary me-3"
                    style={{ cursor: "pointer" }}
                    title="Edit Trainer"
                    onClick={() => onEditClick(trainer)}
                  />
                  <FaTrash
                    className="text-danger"
                    style={{ cursor: "pointer" }}
                    title="Delete Trainer"
                    onClick={() => handleDelete(trainer._id)} // Call the delete handler
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default TrainerList;
