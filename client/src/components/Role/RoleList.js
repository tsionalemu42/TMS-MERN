// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const RoleList = ({ roles, onEditClick, onDelete }) => {
//     const [modules, setModules] = useState({}); // Store module names by ID

//     useEffect(() => {
//         const fetchModules = async () => {
//             try {
//                 const response = await axios.get('/api/modules'); // Assuming you have an endpoint to get modules
//                 const moduleData = response.data.reduce((acc, module) => {
//                     acc[module._id] = module.module_name; // Create a mapping of module IDs to names
//                     return acc;
//                 }, {});
//                 setModules(moduleData); // Save the mapping in the state
//             } catch (error) {
//                 console.error('Error fetching modules:', error);
//             }
//         };

//         fetchModules();
//     }, []); // Only run once on component mount

//     const getModuleNames = (moduleIds) => {
//         return moduleIds.map(id => modules[id]).filter(Boolean).join(', '); // Get names from mapping and join with commas
//     };

//     return (
//         <div>
//                 <table border="2" style={{ borderCollapse: 'collapse' }}>
//                 <thead>
//                     <tr>
//                         <th>Role Name</th>
//                         <th>Modules</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {roles.map(role => (
//                         <tr key={role._id}>
//                             <td>{role.role_name}</td>
//                             <td>{getModuleNames(role.module_ids)}</td> {/* Display module names */}
//                             <td>
//                                 <button onClick={() => onEditClick(role)}>Edit</button>
//                                 <button onClick={() => onDelete(role._id)}>Delete</button>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// };

// export default RoleList;
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaEdit, FaTrash } from 'react-icons/fa'; // Icons for actions

const RoleList = ({ roles, onEditClick, onDelete }) => {
    const [filter, setFilter] = useState(''); // State for filtering roles
    const [modules, setModules] = useState({}); // Store module names by ID

    useEffect(() => {
        const fetchModules = async () => {
            try {
                const response = await axios.get('/api/modules'); // Fetch modules
                const moduleData = response.data.reduce((acc, module) => {
                    acc[module._id] = module.module_name; // Create a mapping of module IDs to names
                    return acc;
                }, {});
                setModules(moduleData);
            } catch (error) {
                console.error('Error fetching modules:', error);
            }
        };

        fetchModules();
    }, []); // Run once on mount

    const getModuleNames = (moduleIds) => {
        return moduleIds.map(id => modules[id]).filter(Boolean).join(', ');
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
                                <td>{getModuleNames(role.module_ids)}</td>
                                <td>
                                    <FaEdit
                                        className="text-primary me-3"
                                        style={{ cursor: 'pointer' }}
                                        title="Edit Role"
                                        onClick={() => onEditClick(role)}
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

