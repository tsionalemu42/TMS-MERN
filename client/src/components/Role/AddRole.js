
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
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/roles', {
                role_name: roleName,
                module_ids: selectedModules,
            });
            onAdd();
            setRoleName('');
            setSelectedModules([]);
            alert('Role added successfully');
        } catch (error) {
            console.error('Error adding role:', error);
            alert('Failed to add role');
        }
    };

    return (
        <div className="card">
            <div className="card-header">Add Role</div>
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
                        <div>
                            {modules.map((module) => (
                                <div key={module._id} className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        value={module._id}
                                        onChange={() => handleCheckboxChange(module._id)}
                                        checked={selectedModules.includes(module._id)}
                                    />
                                    <label className="form-check-label">
                                        {module.module_name}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Add Role
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddRole;
