// 

import React, { useState, useEffect } from "react";
import axios from "axios";
import * as Modules from "../components/Module";

const ModulePage = () => {
  const [modules, setModules] = useState([]);
  const [showModal, setShowModal] = useState(false); // State to control modal visibility
  const [currentModule, setCurrentModule] = useState(null);

  // Fetch modules on page load
  useEffect(() => {
    fetchModules();
  }, []);

  const fetchModules = async () => {
    try {
      const response = await axios.get("/api/modules");
      if (Array.isArray(response.data)) {
        setModules(response.data);
      } else {
        console.error("Data fetched is not an array:", response.data);
      }
    } catch (error) {
      console.error("Error fetching modules:", error);
    }
  };

  // Handle adding a new module
  const handleAddModule = async (newModule) => {
    try {
      await axios.post("/api/modules", newModule);
      setShowModal(false); // Close the modal after successful addition
      fetchModules(); // Refresh module list
    } catch (error) {
      console.error("Error adding module:", error);
    }
  };

  // Handle updating a module
  const handleUpdateModule = async (id, updatedName) => {
    try {
      await axios.patch(`/api/modules/${id}`, { module_name: updatedName });
      fetchModules(); // Refresh the module list after updating
      setCurrentModule(null); // Clear the current module after the update
    } catch (error) {
      console.error("Error updating module:", error);
    }
  };

  return (
    <div className="content-wrapper">
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-8">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title" align="center">Module Registration</h3>
                
                </div>
                <div className="card-body">
                <button
                    className="btn btn-primary"
                    onClick={() => setShowModal(true)} // Toggle modal visibility
                  >
                    Add Module
                  </button>
                  {/* Show AddModule modal when showModal is true */}
                  {showModal && (
                    <Modules.AddModule
                      onAdd={handleAddModule}
                      onClose={() => setShowModal(false)} // Close the modal
                    />
                  )}
                  {currentModule && (
                    <Modules.UpdateModule
                      currentModule={currentModule}
                      onUpdate={handleUpdateModule}
                      setCurrentModule={setCurrentModule}
                    />
                  )}
                  <Modules.ModuleList
                    modules={modules}
                    onEditClick={(module) => setCurrentModule(module)}
                    onRefresh={fetchModules}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ModulePage;
