import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddRole = ({ onAdd }) => {
    const [roleNameEn, setRoleNameEn] = useState(''); // English role name
    const [roleNameAm, setRoleNameAm] = useState(''); // Amharic role name
    const [modules, setModules] = useState([]);
    const [selectedModules, setSelectedModules] = useState([]);
    const [error, setError] = useState('');
    const [isFormVisible, setIsFormVisible] = useState(false); // State to control form visibility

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
        setError(''); // Clear error when a module is selected or deselected
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (selectedModules.length === 0) {
            setError('Please select at least one module.'); // Set error if no module is selected
            return;
        }
        try {
            // Send both the role_name.en (English) and role_name.am (Amharic) to the backend
            await axios.post('/api/roles', {
                role_name: {
                    en: roleNameEn,
                    am: roleNameAm,
                },
                module_ids: selectedModules,
            });
            onAdd(); // Call the parent callback to refresh the roles list
            resetForm(); // Reset all form fields after successful submission
            alert('Role added successfully');
            setIsFormVisible(false); // Hide the form after successful submission
        } catch (error) {
            console.error('Error adding role:', error);
            alert('Failed to add role');
        }
    };

    const handleCancel = () => {
        resetForm(); // Reset the form fields when canceling
        setIsFormVisible(false); // Hide the form completely when canceling
    };

    const resetForm = () => {
        setRoleNameEn(''); // Reset English role name
        setRoleNameAm(''); // Reset Amharic role name
        setSelectedModules([]); // Deselect all modules
        setError(''); // Clear any error messages
    };

    const handleAddRoleClick = () => {
        setIsFormVisible(true); // Show the form when clicking "Add Role"
    };

    // Inline style for grid layout
    const moduleGridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '10px', // Adjust spacing between items
    };

    return (
        <div>
            {/* Show Add Role button only if form is not visible */}
            {!isFormVisible && (
                <button className="btn btn-primary" onClick={handleAddRoleClick}>
                    Add Role
                </button>
            )}

            {/* Display the form when isFormVisible is true */}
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
                                    placeholder="የሮል ስም አስገባ (በአማርኛ)"
                                    className="form-control"
                                    value={roleNameAm}
                                    onChange={(e) => setRoleNameAm(e.target.value)}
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
                                                {module.module_name}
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
                                    onClick={handleCancel} // Reset and hide form when canceling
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
