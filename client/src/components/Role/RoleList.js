import React, { useEffect, useState } from 'react';
import axios from 'axios';

const RoleList = ({ roles, onEditClick, onDelete }) => {
    const [modules, setModules] = useState({}); // Store module names by ID

    useEffect(() => {
        const fetchModules = async () => {
            try {
                const response = await axios.get('/api/modules'); // Assuming you have an endpoint to get modules
                const moduleData = response.data.reduce((acc, module) => {
                    acc[module._id] = module.module_name; // Create a mapping of module IDs to names
                    return acc;
                }, {});
                setModules(moduleData); // Save the mapping in the state
            } catch (error) {
                console.error('Error fetching modules:', error);
            }
        };

        fetchModules();
    }, []); // Only run once on component mount

    const getModuleNames = (moduleIds) => {
        return moduleIds.map(id => modules[id]).filter(Boolean).join(', '); // Get names from mapping and join with commas
    };

    return (
        <div>
                <table border="2" style={{ borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>Role Name</th>
                        <th>Modules</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {roles.map(role => (
                        <tr key={role._id}>
                            <td>{role.role_name}</td>
                            <td>{getModuleNames(role.module_ids)}</td> {/* Display module names */}
                            <td>
                                <button onClick={() => onEditClick(role)}>Edit</button>
                                <button onClick={() => onDelete(role._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default RoleList;
