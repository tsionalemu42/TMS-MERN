
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const AddRole = ({ onAdd }) => {
//     const [roleName, setRoleName] = useState('');
//     const [modules, setModules] = useState([]); // To store modules from the API
//     const [selectedModuleIds, setSelectedModuleIds] = useState([]); // To store selected module IDs

//     useEffect(() => {
//         const fetchModules = async () => {
//             try {
//                 const response = await axios.get('/api/modules'); // Assuming you have an endpoint to get modules
//                 setModules(response.data);
//             } catch (error) {
//                 console.error('Error fetching modules:', error);
//             }
//         };
//         fetchModules();
//     }, []);

//     const handleCheckboxChange = (moduleId) => {
//         setSelectedModuleIds(prevState => 
//             prevState.includes(moduleId) 
//                 ? prevState.filter(id => id !== moduleId) 
//                 : [...prevState, moduleId]
//         );
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const newRole = {
//             role_name: roleName,
//             module_ids: selectedModuleIds // Send selected module IDs as an array
//         };

//         try {
//             await axios.post('/api/roles', newRole);
//             onAdd(); // Trigger refresh
//             alert('Role added successfully');
//             // Reset the form
//             setRoleName('');
//             setSelectedModuleIds([]);
//         } catch (error) {
//             console.error('Error adding role:', error);
//             alert('Failed to add role');
//         }
//     };

//     return (
//         <div>
//                 <form onSubmit={handleSubmit}>
//                 <div>
//                     <br></br>
//                     <label>Role Name:</label>
//                     <input
//                         type="text"
//                         value={roleName}
//                         onChange={(e) => setRoleName(e.target.value)}
//                         required
//                     />
//                 </div>
//                 <div>
//                     <br></br>
//                     <label><b>Select Modules:</b></label>
//                     <div>
//                         {modules.map(module => (
//                             <div key={module._id}>
//                                 <label>
//                                     <input
//                                         type="checkbox"
                                        
//                                         value={module._id}
//                                         checked={selectedModuleIds.includes(module._id)}
//                                         onChange={() => handleCheckboxChange(module._id)}
//                                     />
//                                     {module.module_name} {/* Adjust this to your module name field */}
//                                 </label>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//                 <br></br><button type="submit">Add Role</button>
//             </form>
//         </div>
//     );
// };

// export default AddRole;
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddRole = ({ onAdd }) => {
    const [roleName, setRoleName] = useState('');
    const [modules, setModules] = useState([]);
    const [selectedModules, setSelectedModules] = useState([]);
    const [error, setError] = useState('');
    const [isFormVisible, setIsFormVisible] = useState(false); // State to control form visibility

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
    }, []);

    const handleCheckboxChange = (moduleId) => {
        setSelectedModules((prev) =>
            prev.includes(moduleId)
                ? prev.filter((id) => id !== moduleId)
                : [...prev, moduleId]
        );
        setError(''); // Clear error when a module is selected or deselected
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (selectedModules.length === 0) {
            setError('Please select at least one module.'); // Set error if no module is selected
            return;
        }
        try {
            await axios.post('/api/roles', {
                role_name: roleName,
                module_ids: selectedModules,
            });
            onAdd(); // Call the parent callback to refresh the roles list
            resetForm(); // Reset all form fields after successful submission
            alert('Role added successfully');
            setIsFormVisible(false); // Hide the form after successful submission
        } catch (error) {
            console.error('Error adding role:', error);
            alert('Failed to add role');
        }
    };

    const handleCancel = () => {
        resetForm(); // Reset the form fields when canceling
        setIsFormVisible(false); // Hide the form completely when canceling
    };

    const resetForm = () => {
        setRoleName(''); // Reset role name
        setSelectedModules([]); // Deselect all modules
        setError(''); // Clear any error messages
    };

    const handleAddRoleClick = () => {
        setIsFormVisible(true); // Show the form when clicking "Add Role"
    };

    // Inline style for grid layout
    const moduleGridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '10px', // Adjust spacing between items
    };

    return (
        <div>
            {/* Show Add Role button only if form is not visible */}
            {!isFormVisible && (
                <button className="btn btn-primary" onClick={handleAddRoleClick}>
                    Add Role
                </button>
            )}

            {/* Display the form when isFormVisible is true */}
            {isFormVisible && (
                <div className="card mt-4">
                    <div className="card-header">
                        <h5 className="mb-0">Add Role</h5>
                    </div>
                    <div className="card-body">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Role Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={roleName}
                                    onChange={(e) => setRoleName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Assign Modules</label>
                                <div style={moduleGridStyle}>
                                    {modules.map((module) => (
                                        <div key={module._id} className="form-check">
                                            <input
                                                className="form-check-input"
                                                type="checkbox"
                                                value={module._id}
                                                onChange={() =>
                                                    handleCheckboxChange(module._id)
                                                }
                                                checked={selectedModules.includes(module._id)}
                                            />
                                            <label className="form-check-label">
                                                {module.module_name}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {error && (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                </div>
                            )}
                            <div className="d-flex justify-content-between">
                                <button type="submit" className="btn btn-primary">
                                    Submit
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={handleCancel} // Reset and hide form when canceling
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AddRole;
















