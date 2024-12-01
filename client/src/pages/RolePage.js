// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import * as Roles from '../components/Role';

// const RolePage = () => {
//     const [roles, setRoles] = useState([]);
//     const [currentRole, setCurrentRole] = useState(null);

//     useEffect(() => {
//         fetchRoles();
//     }, []);

//     const fetchRoles = async () => {
//         try {
//             const response = await axios.get('/api/roles'); // Modify this to fetch role details with modules
//             setRoles(response.data); // Assuming each role has an array of module objects
//         } catch (error) {
//             console.error('Error fetching roles:', error);
//         }
//     };
    

//     const handleAdd = () => {
//         fetchRoles();
//     };

//     const handleUpdate = () => {
//         fetchRoles();
//     };

//     const handleDelete = async (roleId) => {
//         const confirmDelete = window.confirm("Are you sure you want to delete this role?");
//         if (confirmDelete) {
//             try {
//                 await axios.delete(`/api/roles/${roleId}`); // Send a delete request to your API
//                 fetchRoles(); // Refresh the roles list after deletion
//                 alert('Role deleted successfully');
//             } catch (error) {
//                 console.error('Error deleting role:', error);
//                 alert('Failed to delete role');
//             }
//         }
//     };

//     return (
//         <div>
//             <table border='2' style={{ borderCollapse: 'collapse' }}>
//                 <caption><h1>Role Management</h1></caption>
//                 <thead>
//                     <tr>
//                         <th>Add Role</th>
//                         <th>Role List</th>
//                         <th>Update Role</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     <tr>
//                         <td>
//                             <Roles.AddRole onAdd={handleAdd} />
//                         </td>
//                         <td>
//                         <Roles.RoleList 
//                                 roles={roles} 
//                                 onEditClick={setCurrentRole} 
//                                 onDelete={handleDelete} // Pass the handleDelete function
//                             />
//                         </td>
//                         <td>
//                         {currentRole && (
//                                 <Roles.UpdateRole 
//                                     currentRole={currentRole} 
//                                     onUpdate={handleUpdate} 
//                                     setCurrentRole={setCurrentRole} 
//                                 />
//                             )}
//                         </td>
//                     </tr>
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default RolePage;
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import * as Roles from '../components/Role';

// const RolePage = () => {
//     const [roles, setRoles] = useState([]);
//     const [currentRole, setCurrentRole] = useState(null);

//     useEffect(() => {
//         fetchRoles();
//     }, []);

//     const fetchRoles = async () => {
//         try {
//             const response = await axios.get('/api/roles');
//             setRoles(response.data);
//         } catch (error) {
//             console.error('Error fetching roles:', error);
//         }
//     };

//     const handleAdd = () => fetchRoles();
//     const handleUpdate = () => {
//         fetchRoles();
//         setCurrentRole(null); // Reset currentRole to show AddRole component again
//     };

//     const handleDelete = async (roleId) => {
//         if (window.confirm('Are you sure you want to delete this role?')) {
//             try {
//                 await axios.delete(`/api/roles/${roleId}`);
//                 fetchRoles();
//                 alert('Role deleted successfully');
//             } catch (error) {
//                 console.error('Error deleting role:', error);
//                 alert('Failed to delete role');
//             }
//         }
//     };

//     return (
//         <div className="container mt-5">
//             <h1 className="text-center mb-4">Role Registration</h1>
//             <div className="row">
//                 <div className="col-md-4">
//                     {/* Show UpdateRole if a role is being updated, otherwise show AddRole */}
//                     {currentRole ? (
//                         <Roles.UpdateRole
//                             currentRole={currentRole}
//                             onUpdate={handleUpdate}
//                             setCurrentRole={setCurrentRole}
//                         />
//                     ) : (
//                         <Roles.AddRole onAdd={handleAdd} />
//                     )}
//                 </div>
//                 <div className="col-md-8">
//                     <Roles.RoleList
//                         roles={roles}
//                         onEditClick={setCurrentRole} // Set the role to update
//                         onDelete={handleDelete}
//                     />
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default RolePage;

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
                                    <h4 className="card-title" align="center">
                                        Role Registration
                                    </h4>
                                    <button
                                        className="btn btn-primary"
                                        onClick={() => setShowAddModal(true)} // Show Add Role modal
                                    >
                                        Add Role
                                    </button>
                                </div>
                                <div className="card-body">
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
