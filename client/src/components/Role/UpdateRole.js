// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const UpdateRole = ({ currentRole, onUpdate, setCurrentRole }) => {
//     const [roleName, setRoleName] = useState('');
//     const [modules, setModules] = useState([]);
//     const [selectedModuleIds, setSelectedModuleIds] = useState([]);

//     // Fetch modules and set role data when currentRole changes
//     useEffect(() => {
//         const fetchModules = async () => {
//             try {
//                 const response = await axios.get('/api/modules');
//                 setModules(response.data);
//             } catch (error) {
//                 console.error('Error fetching modules:', error);
//             }
//         };

//         fetchModules();

//         // Set the role name and selected module IDs if currentRole is provided
//         if (currentRole) {
//             setRoleName(currentRole.role_name);
//             setSelectedModuleIds(currentRole.module_ids);
//         }
//     }, [currentRole]);

//     const handleCheckboxChange = (moduleId) => {
//         setSelectedModuleIds(prevState =>
//             prevState.includes(moduleId)
//                 ? prevState.filter(id => id !== moduleId)
//                 : [...prevState, moduleId]
//         );
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const updatedRole = {
//             role_name: roleName,
//             module_ids: selectedModuleIds,
//         };
    
//         console.log('Updating role ID:', currentRole?._id);
//         console.log('Updated role data:', updatedRole);
    
//         try {
//             await axios.put(`/api/roles/${currentRole._id}`, updatedRole);
//             onUpdate(); // Trigger refresh in parent
//             alert('Role updated successfully');
//             setCurrentRole(null); // Reset the current role
//         } catch (error) {
//             console.error('Error updating role:', error.response || error);
//             alert(`Failed to update role: ${error.response?.data?.message || error.message}`);
//         }
//     };
    

//     return (
//         <div>
           
//             <form onSubmit={handleSubmit}>
//                 <div>
//                     <label>Role Name:</label>
//                     <input
//                         type="text"
//                         value={roleName}
//                         onChange={(e) => setRoleName(e.target.value)}
//                         required
//                     />
//                 </div>
//                 <div>
//                     <br></br>
//                     <label><b>Select Modules:</b></label>
//                     <div>
//                         {modules.map(module => (
//                             <div key={module._id}>
//                                 <label>
//                                     <input
//                                         type="checkbox"
//                                         value={module._id}
//                                         checked={selectedModuleIds.includes(module._id)}
//                                         onChange={() => handleCheckboxChange(module._id)}
//                                     />
//                                     {module.module_name}
//                                 </label>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//                 <br></br>
//                 <button type="submit" >Update Role</button>
//             </form>
//         </div>
//     );
// };

// export default UpdateRole;
import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateRole = ({ currentRole, onUpdate, setCurrentRole }) => {
    const [roleName, setRoleName] = useState("");
    const [modules, setModules] = useState([]);
    const [selectedModuleIds, setSelectedModuleIds] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchModules = async () => {
            try {
                const response = await axios.get("/api/modules");
                setModules(response.data); // Populate available modules
            } catch (error) {
                console.error("Error fetching modules:", error);
            }
        };

        // Fetch modules on component mount
        fetchModules();

        // Set current role data (roleName and selectedModuleIds)
        if (currentRole) {
            setRoleName(currentRole.role_name || "");
            setSelectedModuleIds(currentRole.module_ids || []);
        }
    }, [currentRole]);

    const handleCheckboxChange = (moduleId) => {
        setSelectedModuleIds((prev) =>
            prev.includes(moduleId)
                ? prev.filter((id) => id !== moduleId)
                : [...prev, moduleId]
        );
        setError(""); // Clear error when a module is selected
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedModuleIds || selectedModuleIds.length === 0) {
            setError("Please select at least one module.");
            return;
        }

        try {
            await axios.put(`/api/roles/${currentRole._id}`, {
                role_name: roleName,
                module_ids: selectedModuleIds,
            });

            alert("Role updated successfully.");
            onUpdate(); // Trigger parent refresh
            setCurrentRole(null); // Close the update form
        } catch (error) {
            console.error("Error updating role:", error.response || error);
            alert(
                `Failed to update role: ${
                    error.response?.data?.message || error.message
                }`
            );
        }
    };

    const handleCancel = () => {
        setCurrentRole(null); // Close the update form
    };

    return (
        <div className="card mt-4">
            <div className="card-header">
                <h5 className="mb-0">Update Role</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Role Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={roleName}
                            onChange={(e) => setRoleName(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Assign Modules</label>
                        <div>
                            {modules.length > 0 ? (
                                modules.map((module) => (
                                    <div key={module._id} className="form-check">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            value={module._id}
                                            checked={selectedModuleIds.includes(
                                                module._id
                                            )}
                                            onChange={() =>
                                                handleCheckboxChange(module._id)
                                            }
                                        />
                                        <label className="form-check-label">
                                            {module.module_name}
                                        </label>
                                    </div>
                                ))
                            ) : (
                                <p className="text-muted">Loading modules...</p>
                            )}
                        </div>
                    </div>
                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}
                    <div className="d-flex justify-content-between">
                        <button type="submit" className="btn btn-primary">
                            Update Role
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateRole;

