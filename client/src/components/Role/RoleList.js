import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaEdit, FaTrash } from 'react-icons/fa';

const RoleList = ({ roles, onEditClick, onDelete }) => {
    const [filter, setFilter] = useState(''); // State for filtering roles
    const [modules, setModules] = useState({}); // Store module names by ID
    const [loading, setLoading] = useState(true); // Loading state for modules

    useEffect(() => {
        const fetchModules = async () => {
            try {
                const response = await axios.get('/api/modules'); // Fetch modules
                const moduleData = response.data.reduce((acc, module) => {
                    acc[module._id] = module.module_name; // Create a mapping of module IDs to names
                    return acc;
                }, {});
                setModules(moduleData);
                setLoading(false); // Set loading to false after data is fetched
            } catch (error) {
                console.error('Error fetching modules:', error);
                setLoading(false);
            }
        };

        fetchModules();
    }, []); // Run once on mount

    const getModuleNames = (moduleIds) => {
        return moduleIds.map(id => modules[id]).filter(Boolean).join(', ');
    };

    const handleEditClick = (role) => {
        // if (!role.module_ids || role.module_ids.length === 0) {
        //     alert('Please select at least one module before updating the role.');
        //     return;
        // }
        onEditClick(role); // Proceed to edit if validation passes
    };

    const filteredRoles = roles.filter(role =>
        role.role_name.toLowerCase().includes(filter.toLowerCase())
    );

    return (
        <div className="card-body">
            <table className="table table-bordered table-striped">
                <thead className="bg-primary text-white">
                    <tr>
                        <th style={{ width: '5%' }}>#</th>
                        <th>
                            Role Name
                            <input
                                type="text"
                                className="form-control form-control-sm mt-2"
                                placeholder="Filter roles"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            />
                        </th>
                        <th>Modules</th>
                        <th style={{ width: '15%' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredRoles.length === 0 ? (
                        <tr>
                            <td colSpan="4" className="text-center text-muted">
                                No roles match the filter
                            </td>
                        </tr>
                    ) : (
                        filteredRoles.map((role, index) => (
                            <tr key={role._id}>
                                <td>{index + 1}</td>
                                <td>{role.role_name}</td>
                                <td>
                                    {loading ? (
                                        'Loading modules...'
                                    ) : (
                                        getModuleNames(role.module_ids)
                                    )}
                                </td>
                                <td>
                                    <FaEdit
                                        className="text-primary me-3"
                                        style={{ cursor: 'pointer' }}
                                        title="Edit Role"
                                        onClick={() => handleEditClick(role)}
                                    />
                                    <FaTrash
                                        className="text-danger"
                                        style={{ cursor: 'pointer' }}
                                        title="Delete Role"
                                        onClick={() => onDelete(role._id)}
                                    />
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default RoleList;
