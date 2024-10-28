
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddRole = ({ onAdd }) => {
    const [roleName, setRoleName] = useState('');
    const [modules, setModules] = useState([]); // To store modules from the API
    const [selectedModuleIds, setSelectedModuleIds] = useState([]); // To store selected module IDs

    useEffect(() => {
        const fetchModules = async () => {
            try {
                const response = await axios.get('/api/modules'); // Assuming you have an endpoint to get modules
                setModules(response.data);
            } catch (error) {
                console.error('Error fetching modules:', error);
            }
        };
        fetchModules();
    }, []);

    const handleCheckboxChange = (moduleId) => {
        setSelectedModuleIds(prevState => 
            prevState.includes(moduleId) 
                ? prevState.filter(id => id !== moduleId) 
                : [...prevState, moduleId]
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newRole = {
            role_name: roleName,
            module_ids: selectedModuleIds // Send selected module IDs as an array
        };

        try {
            await axios.post('/api/roles', newRole);
            onAdd(); // Trigger refresh
            alert('Role added successfully');
            // Reset the form
            setRoleName('');
            setSelectedModuleIds([]);
        } catch (error) {
            console.error('Error adding role:', error);
            alert('Failed to add role');
        }
    };

    return (
        <div>
                <form onSubmit={handleSubmit}>
                <div>
                    <br></br>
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
                                    {module.module_name} {/* Adjust this to your module name field */}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
                <br></br><button type="submit">Add Role</button>
            </form>
        </div>
    );
};

export default AddRole;
