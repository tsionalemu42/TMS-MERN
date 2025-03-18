import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateModule = ({ currentModule, onUpdate, setCurrentModule }) => {
    const [moduleNameEn, setModuleNameEn] = useState("");
    const [moduleNameAm, setModuleNameAm] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (currentModule) {
            console.log("Current Module Data:", currentModule);
            setModuleNameEn(currentModule.module_name?.en || "");
            setModuleNameAm(currentModule.module_name?.am || "");
        }
    }, [currentModule]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!moduleNameEn.trim() || !moduleNameAm.trim()) {
            setError("Module name is required.");
            return;
        }

        console.log("Updating module with:", {
            module_name: { en: moduleNameEn, am: moduleNameAm },
        });

        try {
            await axios.put(`/api/modules/${currentModule._id}`, {
                module_name: { en: moduleNameEn, am: moduleNameAm },
            });

            onUpdate();
            setCurrentModule(null);
        } catch (error) {
            console.error("Error updating module:", error.response || error);
            alert(`Failed to update module: ${error.response?.data?.message || error.message}`);
        }
    };

    const handleCancel = () => {
        setCurrentModule(null);
    };

    return (
        <div className="card mt-4">
            <div className="card-header">
                <h5 className="mb-0">Update Module</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Module Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={moduleNameEn}
                            onChange={(e) => setModuleNameEn(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">የሞዱል ስም</label>
                        <input
                            type="text"
                            className="form-control"
                            value={moduleNameAm}
                            onChange={(e) => setModuleNameAm(e.target.value)}
                            required
                        />
                    </div>
                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}
                    <div className="d-flex justify-content-between">
                        <button type="submit" className="btn btn-primary">
                            Update Module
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

export default UpdateModule;
