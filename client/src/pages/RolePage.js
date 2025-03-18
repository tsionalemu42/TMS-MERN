import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as Roles from '../components/Role';

const RolePage = () => {
    const [roles, setRoles] = useState([]);
    const [currentRole, setCurrentRole] = useState(null);
    const [showAddModal, setShowAddModal] = useState(true); // Set to true to show AddRole by default
    const [showUpdateModal, setShowUpdateModal] = useState(false);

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
        fetchRoles();
        setShowAddModal(false);
    };

    const handleUpdate = async () => {
        try {
            await fetchRoles();
            setCurrentRole(null);
            setShowUpdateModal(false);
            alert('Role updated successfully!');
        } catch (error) {
            console.error('Error updating role:', error);
            alert('Failed to update role');
        }
    };

    const handleDelete = async (roleId) => {
        if (window.confirm('Are you sure you want to delete this role?')) {
            try {
                await axios.delete(`/api/roles/${roleId}`);
                fetchRoles();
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

                                    {/* Show AddRole modal automatically on page load */}
                                    {showAddModal && (
                                        <Roles.AddRole
                                            onAdd={handleAdd}
                                            onClose={() => setShowAddModal(false)}
                                        />
                                    )}

                                    {/* Show UpdateRole modal when currentRole is selected and showUpdateModal is true */}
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
                                            setShowUpdateModal(true);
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
