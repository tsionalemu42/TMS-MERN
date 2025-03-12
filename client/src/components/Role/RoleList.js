import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaEdit, FaTrash } from 'react-icons/fa';

const RoleList = ({ roles, onEditClick, onDelete }) => {
    const [filter, setFilter] = useState(''); // State for filtering roles
    const [modules, setModules] = useState({}); // Store module names by ID
    const [loading, setLoading] = useState(true); // Loading state for modules
    const [schedules, setSchedules] = useState([]); // State for schedules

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

        const fetchSchedules = async () => {
            try {
                // Fetch schedules to check if roles are assigned
                const schedulesResponse = await axios.get('/api/schedules');
                setSchedules(schedulesResponse.data || []);
            } catch (error) {
                console.error('Error fetching schedules:', error);
            }
        };

        fetchModules();
        fetchSchedules();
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

    const handleDeleteClick = async (roleId) => {
        try {
            // Check if roleId is valid and not null
            const isAssignedToSchedule = schedules.some((schedule) =>
                schedule.role_id && schedule.role_id.toString() === roleId.toString() // Check if role_id is valid
            );
    
            // If the role is assigned to a schedule, interrupt the delete process
            if (isAssignedToSchedule) {
                alert(
                    'This role is assigned to one or more schedules and cannot be deleted. Please unassign it before attempting to delete.'
                );
                return;
            }
    
            // Confirm deletion for unassigned roles
            const isConfirmed = window.confirm('Are you sure you want to delete this unassigned role?');
            if (isConfirmed) {
                // Call onDelete function
                await onDelete(roleId);
            }
    
        } catch (error) {
            console.error('Error deleting role:', error);
            alert('An error occurred while attempting to delete the role.');
        }
    };
    
    const filteredRoles = roles.filter(role =>
        role.role_name.en.toLowerCase().includes(filter.toLowerCase()) || // English filter
        role.role_name.am.toLowerCase().includes(filter.toLowerCase())   // Amharic filter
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
                                <td>
                                    {/* Display role name with English first and Amharic in parentheses */}
                                    <div>
                                        <strong>{role.role_name.en}</strong>
                                        <span> ({role.role_name.am})</span>
                                    </div>
                                </td>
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
                                        onClick={() => handleDeleteClick(role._id)}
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
