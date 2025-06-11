// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const DeleteRole = ({ onDelete, roles }) => {
//     const [selectedRoleId, setSelectedRoleId] = useState('');

//     const handleDelete = async () => {
//         if (!selectedRoleId) {
//             alert('Please select a role to delete');
//             return;
//         }

//         try {
//             await axios.delete(`/api/roles/${selectedRoleId}`);
//             alert('Role deleted successfully');
//             onDelete(); // Trigger refresh in parent
//             setSelectedRoleId(''); // Reset the selected role after deletion
//         } catch (error) {
//             console.error('Error deleting role:', error);
//             alert('Failed to delete role');
//         }
//     };

//     return (
//         <div>
//             <h2>Delete Role</h2>
//             <div>
//                 <label>Select Role to Delete:</label>
//                 <select
//                     value={selectedRoleId}
//                     onChange={(e) => setSelectedRoleId(e.target.value)}
//                 >
//                     <option value="">--Select a Role--</option>
//                     {roles.map((role) => (
//                         <option key={role._id} value={role._id}>
//                             {role.role_name.en}
//                         </option>
//                     ))}
//                 </select>
//             </div>
//             <button onClick={handleDelete} disabled={!selectedRoleId}>
//                 Delete Role
//             </button>
//         </div>
//     );
// };

// export default DeleteRole;
