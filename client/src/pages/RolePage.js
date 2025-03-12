
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as Roles from '../components/Role';

const RolePage = () => {
    const [roles, setRoles] = useState([]);
    const [currentRole, setCurrentRole] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false); // Modal state for adding role
    const [showUpdateModal, setShowUpdateModal] = useState(false); // Modal state for updating role

    useEffect(() => {
        fetchRoles();
    }, []);

    const fetchRoles = async () => {
        try {
            const response = await axios.get('/api/roles');
            setRoles(response.data);
        } catch (error) {
            console.error('Error fetching roles:', error);
        }
    };

    const handleAdd = () => {
        fetchRoles(); // Refetch the roles after adding
        setShowAddModal(false); // Close the modal after adding
    };

    const handleUpdate = () => {
        fetchRoles(); // Refetch the roles after updating
        setShowUpdateModal(false); // Close the modal after updating
    };

    const handleDelete = async (roleId) => {
        if (window.confirm('Are you sure you want to delete this role?')) {
            try {
                await axios.delete(`/api/roles/${roleId}`);
                fetchRoles(); // Refetch roles after deletion
                alert('Role deleted successfully');
            } catch (error) {
                console.error('Error deleting role:', error);
                alert('Failed to delete role');
            }
        }
    };

    return (
        <div className="content-wrapper">
            <section className="content">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="card">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    <h3 className="card-title" align="center">
                                     Role Registration 
                                    </h3>

                                                   
                                </div>
                                <div className="card-body">
                                     <Roles.AddRole
                                            onAdd={handleAdd}
                                            onClose={() => setShowAddModal(false)}
                                        />
                                    {/* Show AddRole modal when showAddModal is true */}
                                    {showAddModal && (
                                        <Roles.AddRole
                                            onAdd={handleAdd}
                                            onClose={() => setShowAddModal(false)}
                                        />
                                    )}
                                    {/* Show UpdateRole modal when currentRole is selected */}
                                    {currentRole && showUpdateModal && (
                                        <Roles.UpdateRole
                                            currentRole={currentRole}
                                            onUpdate={handleUpdate}
                                            setCurrentRole={setCurrentRole}
                                        />
                                    )}
                                    {/* List of roles */}
                                    <Roles.RoleList
                                        roles={roles}
                                        onEditClick={(role) => {
                                            setCurrentRole(role);
                                            setShowUpdateModal(true); // Show the update modal
                                        }}
                                        onDelete={handleDelete}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default RolePage;
