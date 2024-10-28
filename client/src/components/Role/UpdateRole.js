import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UpdateRole = ({ currentRole, onUpdate, setCurrentRole }) => {
    const [roleName, setRoleName] = useState('');
    const [modules, setModules] = useState([]);
    const [selectedModuleIds, setSelectedModuleIds] = useState([]);

    // Fetch modules and set role data when currentRole changes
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

        // Set the role name and selected module IDs if currentRole is provided
        if (currentRole) {
            setRoleName(currentRole.role_name);
            setSelectedModuleIds(currentRole.module_ids);
        }
    }, [currentRole]);

    const handleCheckboxChange = (moduleId) => {
        setSelectedModuleIds(prevState =>
            prevState.includes(moduleId)
                ? prevState.filter(id => id !== moduleId)
                : [...prevState, moduleId]
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const updatedRole = {
            role_name: roleName,
            module_ids: selectedModuleIds,
        };
    
        console.log('Updating role ID:', currentRole?._id);
        console.log('Updated role data:', updatedRole);
    
        try {
            await axios.put(`/api/roles/${currentRole._id}`, updatedRole);
            onUpdate(); // Trigger refresh in parent
            alert('Role updated successfully');
            setCurrentRole(null); // Reset the current role
        } catch (error) {
            console.error('Error updating role:', error.response || error);
            alert(`Failed to update role: ${error.response?.data?.message || error.message}`);
        }
    };
    

    return (
        <div>
           
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Role Name:</label>
                    <input
                        type="text"
                        value={roleName}
                        onChange={(e) => setRoleName(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <br></br>
                    <label><b>Select Modules:</b></label>
                    <div>
                        {modules.map(module => (
                            <div key={module._id}>
                                <label>
                                    <input
                                        type="checkbox"
                                        value={module._id}
                                        checked={selectedModuleIds.includes(module._id)}
                                        onChange={() => handleCheckboxChange(module._id)}
                                    />
                                    {module.module_name}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
                <br></br>
                <button type="submit" >Update Role</button>
            </form>
        </div>
    );
};

export default UpdateRole;
