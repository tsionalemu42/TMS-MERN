import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddRole = ({ onAdd }) => {
    const [roleNameEn, setRoleNameEn] = useState('');
    const [roleNameAm, setRoleNameAm] = useState('');
    const [shortName, setShortName] = useState('');
    const [modules, setModules] = useState([]);
    const [selectedModules, setSelectedModules] = useState([]);
    const [error, setError] = useState('');
    const [isFormVisible, setIsFormVisible] = useState(false);

    useEffect(() => {
        const fetchModules = async () => {
            try {
                const response = await axios.get('/api/modules');
                setModules(response.data);
            } catch (error) {
                console.error('Error fetching modules:', error);
            }
        };
        fetchModules();
    }, []);

    const handleCheckboxChange = (moduleId) => {
        setSelectedModules((prev) =>
            prev.includes(moduleId)
                ? prev.filter((id) => id !== moduleId)
                : [...prev, moduleId]
        );
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!roleNameEn.trim() || !roleNameAm.trim()) {
            setError('Role name is required.');
            return;
        }

        if (!shortName.trim()) {
            setError('Short name is required');
            return;
        }

        if (selectedModules.length === 0) {
            setError('Please select at least one module.');
            return;
        }

        try {
            const payload = {
                role_name: {
                    en: roleNameEn.trim(),
                    am: roleNameAm.trim(),
                },
                short_name: shortName.trim(),
                module_ids: selectedModules
            };

            console.log("Sending request with payload:", payload);
            const response = await axios.post('/api/roles', payload);
            console.log("Response received:", response.data);

            onAdd();
            resetForm();
            alert('Role added successfully');
            setIsFormVisible(false);
        } catch (error) {
            console.error('Error adding role:', error);
            if (error.response) {
                console.error("Server response:", error.response.data);
                setError(error.response.data.message || "Failed to add role.");
            } else {
                setError('Failed to add role. Please check the console for details.');
            }
        }
    };

    const handleCancel = () => {
        resetForm();
        setIsFormVisible(false); // Properly hide the form
    };

    const resetForm = () => {
        setRoleNameEn('');
        setRoleNameAm('');
        setShortName('');
        setSelectedModules([]);
        setError('');
    };

    const moduleGridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '10px',
    };

    return (
        <div>
            {/* Show Add Role button only when form is hidden */}
            {!isFormVisible && (
                <button 
                    className="btn btn-primary mb-3" 
                    onClick={() => setIsFormVisible(true)}
                >
                    Add Role
                </button>
            )}

            {isFormVisible && (
                <div className="card mt-4">
                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <input
                                    type="text"
                                    placeholder="Enter Role Name (English)"
                                    className="form-control"
                                    value={roleNameEn}
                                    onChange={(e) => setRoleNameEn(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <input
                                    type="text"
                                    placeholder="የሮል ስም ያስገቡ (Amharic)"
                                    className="form-control"
                                    value={roleNameAm}
                                    onChange={(e) => setRoleNameAm(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <input
                                    type="text"
                                    placeholder="Enter Short Name"
                                    className="form-control"
                                    value={shortName}
                                    onChange={(e) => setShortName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label"><b>Select the Corresponding Modules</b></label>
                                <div style={moduleGridStyle}>
                                    {modules.map((module) => (
                                        <div key={module._id} className="form-check">
                                            <b>
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    value={module._id}
                                                    onChange={() => handleCheckboxChange(module._id)}
                                                    checked={selectedModules.includes(module._id)}
                                                />
                                            </b>
                                            <label className="form-check-label">
                                                {module.module_name.en}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            )}
                            <div className="d-flex justify-content-between">
                                <button type="submit" className="btn btn-primary">
                                    Submit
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
            )}
        </div>
    );
};

export default AddRole;
