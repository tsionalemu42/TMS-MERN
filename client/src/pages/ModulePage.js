import React, { useState, useEffect } from "react";
import axios from "axios";
import * as Modules from "../components/Module";

const ModulePage = () => {
  const [modules, setModules] = useState([]);
  const [currentModule, setCurrentModule] = useState(null);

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
                  <h3 className="card-title">Module Management</h3>
                </div>
                <div className="card-body">
                  <Modules.AddModule onAdd={fetchModules} />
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
