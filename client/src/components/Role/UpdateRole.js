import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateRole = ({ currentRole, onUpdate, setCurrentRole }) => {
    const [roleNameEn, setRoleNameEn] = useState(""); 
    const [roleNameAm, setRoleNameAm] = useState(""); 
    const [shortName, setShortName] = useState(""); 
    const [modules, setModules] = useState([]); 
    const [selectedModuleIds, setSelectedModuleIds] = useState([]); 
    const [error, setError] = useState(""); 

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

        if (currentRole) {
            console.log("Current Role Data:", currentRole); // Debugging Log

            setRoleNameEn(currentRole.role_name?.en || ""); 
            setRoleNameAm(currentRole.role_name?.am || ""); 
            setShortName(currentRole.short_name || ""); 
            setSelectedModuleIds(currentRole.module_ids || []); 
        }
    }, [currentRole]);

    const handleCheckboxChange = (moduleId) => {
        setSelectedModuleIds((prev) =>
            prev.includes(moduleId)
                ? prev.filter((id) => id !== moduleId)
                : [...prev, moduleId]
        );
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
    
        if (!roleNameEn.trim() || !roleNameAm.trim()) {
            setError("Role name is required.");
            return;
        }
    
        if (!shortName.trim()) {
            setError("Short name is required.");
            return;
        }
    
        console.log("Updating role with:", {
            role_name: { en: roleNameEn, am: roleNameAm },
            short_name: shortName,
            module_ids: selectedModuleIds.map(String),
        });
    
        try {
            await axios.put(`/api/roles/${currentRole._id}`, {
                role_name: { en: roleNameEn, am: roleNameAm },
                short_name: shortName,
                module_ids: selectedModuleIds.map(String),
            });
    
            // alert("Role updated successfully.");
             onUpdate();
            setCurrentRole(null);
        } catch (error) {
            console.error("Error updating role:", error.response || error);
            alert(`Failed to update role: ${error.response?.data?.message || error.message}`);
        }
    };
    

    const handleCancel = () => {
        setCurrentRole(null);
    };

    return (
        <div className="card mt-4">
            <div className="card-header">
                <h5 className="mb-0">Update Role</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Role Name (English)</label>
                        <input
                            type="text"
                            className="form-control"
                            value={roleNameEn}
                            onChange={(e) => setRoleNameEn(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">የሮል ስም (በአማርኛ)</label>
                        <input
                            type="text"
                            className="form-control"
                            value={roleNameAm}
                            onChange={(e) => setRoleNameAm(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Short Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={shortName}
                            onChange={(e) => setShortName(e.target.value)}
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
                                            checked={selectedModuleIds.includes(module._id)}
                                            onChange={() => handleCheckboxChange(module._id)}
                                        />
                                        <label className="form-check-label">
                                            {module.module_name.en}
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
                        <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateRole;


