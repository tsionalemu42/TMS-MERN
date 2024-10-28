import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as Roles from '../components/Role';

const RolePage = () => {
    const [roles, setRoles] = useState([]);
    const [currentRole, setCurrentRole] = useState(null);

    useEffect(() => {
        fetchRoles();
    }, []);

    const fetchRoles = async () => {
        try {
            const response = await axios.get('/api/roles'); // Modify this to fetch role details with modules
            setRoles(response.data); // Assuming each role has an array of module objects
        } catch (error) {
            console.error('Error fetching roles:', error);
        }
    };
    

    const handleAdd = () => {
        fetchRoles();
    };

    const handleUpdate = () => {
        fetchRoles();
    };

    const handleDelete = async (roleId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this role?");
        if (confirmDelete) {
            try {
                await axios.delete(`/api/roles/${roleId}`); // Send a delete request to your API
                fetchRoles(); // Refresh the roles list after deletion
                alert('Role deleted successfully');
            } catch (error) {
                console.error('Error deleting role:', error);
                alert('Failed to delete role');
            }
        }
    };

    return (
        <div>
            <table border='2' style={{ borderCollapse: 'collapse' }}>
                <caption><h1>Role Management</h1></caption>
                <thead>
                    <tr>
                        <th>Add Role</th>
                        <th>Role List</th>
                        <th>Update Role</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <Roles.AddRole onAdd={handleAdd} />
                        </td>
                        <td>
                        <Roles.RoleList 
                                roles={roles} 
                                onEditClick={setCurrentRole} 
                                onDelete={handleDelete} // Pass the handleDelete function
                            />
                        </td>
                        <td>
                        {currentRole && (
                                <Roles.UpdateRole 
                                    currentRole={currentRole} 
                                    onUpdate={handleUpdate} 
                                    setCurrentRole={setCurrentRole} 
                                />
                            )}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default RolePage;
