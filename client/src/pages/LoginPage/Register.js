// import { useState, useEffect } from "react";
// import axios from "axios";

// const Register = () => {
//   const [form, setForm] = useState({
//     username: "",
//     email: "",
//     password: "",
//     role: "Trainee", // Default role
//   });

//   const [users, setUsers] = useState([]);
//   const [editingUser, setEditingUser] = useState(null);

//   // Fetch all users on component mount
//   const fetchUsers = async () => {
//     try {
//       const response = await axios.get("http://localhost:5000/api/auth/users");
//       setUsers(response.data); // Assuming the response contains the list of users
//     } catch (error) {
//       console.error("Error fetching users:", error);
//     }
//   };

//   useEffect(() => {
//     fetchUsers(); // Call fetchUsers when the component is mounted
//   }, []);



//   const handleSubmit = async (e) => {
//     e.preventDefault();
  
//     const formData = { 
//       ...form, 
//       role: form.role.toLowerCase() // Ensure role is lowercase before sending
//     };
  
//     try {
//       if (editingUser) {
//         // Update existing user
//         await axios.put(`http://localhost:5000/api/auth/users/${editingUser._id}`, formData);
//         alert("User updated successfully!");
//       } else {
//         // Register new user
//         await axios.post("http://localhost:5000/api/auth/register", formData);
//         alert("Registration successful!");
//       }
//       setForm({ username: "", email: "", password: "", role: "Trainee" }); // Reset form
//       setEditingUser(null); // Clear editing state
//       fetchUsers(); // Re-fetch users after update/registration
//     } catch (error) {
//       alert("Action failed: " + error.response?.data?.message);
//     }
//   };
  

//   // Handle edit user
//   const handleEdit = (user) => {
//     setEditingUser(user);
//     setForm({ username: user.username, email: user.email, password: "", role: user.role });
//   };

//   // Handle delete user
//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:5000/api/auth/users/${id}`);
//       alert("User deleted successfully!");
//       fetchUsers(); // Re-fetch users after delete
//     } catch (error) {
//       alert("Delete failed: " + error.response?.data?.message);
//     }
//   };

//   return (
//     <div>
//       <h2>{editingUser ? "Edit User" : "Register User"}</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Username"
//           value={form.username}
//           onChange={(e) => setForm({ ...form, username: e.target.value })}
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           value={form.email}
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={form.password}
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//         />
//         <select
//           value={form.role}
//           onChange={(e) => setForm({ ...form, role: e.target.value })}
//         >
//           <option value="trainee">trainee</option>
//           <option value="trainer">trainer</option>
//           <option value="admin">admin</option>
//           <option value="user">user</option>
//         </select>

//         <button type="submit">{editingUser ? "Update" : "Register"}</button>
//       </form>

//       <h3>Users List</h3>
//       <table className="user-table">
//         <thead>
//           <tr>
//             <th>Username</th>
//             <th>Email</th>
//             <th>Role</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user) => (
//             <tr key={user._id}>
//               <td>{user.username}</td>
//               <td>{user.email}</td>
//               <td>{user.role}</td>
//               <td>
//                 <button onClick={() => handleEdit(user)}>Edit</button>
//                 <button onClick={() => handleDelete(user._id)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <style jsx>{`
//         table.user-table {
//           width: 100%;
//           border-collapse: collapse;
//           margin-top: 20px;
//         }

//         th, td {
//           padding: 8px 12px;
//           text-align: left;
//           border: 1px solid #ddd;
//         }

//         th {
//           background-color: #f2f2f2;
//         }

//         tr:nth-child(even) {
//           background-color: #f9f9f9;
//         }

//         tr:hover {
//           background-color: #f1f1f1;
//         }

//         button {
//           margin-right: 8px;
//           padding: 6px 12px;
//           cursor: pointer;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Register;



import { useState, useEffect } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import axios from "axios";

const Register = () => {
  const [form, setForm] = useState({ username: "", email: "", password: "", role: "Trainee" });
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [filter, setFilter] = useState("");

  const fetchUsers = async () => {
    try { const response = await axios.get("http://localhost:5000/api/auth/users"); setUsers(response.data); } catch (error) { console.error("Error fetching users:", error); }
  };
  useEffect(() => { fetchUsers(); }, []);

  const validateForm = () => {
    const { username, email, password } = form;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!username.trim()) return "Username is required.";
    if (!email.trim() || !emailPattern.test(email)) return "Valid email is required.";
    if (!password.trim() || password.length < 6) return "Password must be at least 6 characters long.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) { alert(error); return; }
    const formData = { ...form, role: form.role.toLowerCase() };
    try { if (editingUser) { await axios.put(`http://localhost:5000/api/auth/users/${editingUser._id}`, formData); alert("User updated successfully!"); } else { await axios.post("http://localhost:5000/api/auth/register", formData); alert("Registration successful!"); } setForm({ username: "", email: "", password: "", role: "Trainee" }); setEditingUser(null); fetchUsers(); } catch (error) { alert("Action failed: " + error.response?.data?.message); }
  };

  const handleEdit = (user) => { setEditingUser(user); setForm({ username: user.username, email: user.email, password: "", role: user.role }); };
  const handleDelete = async (id) => { if (window.confirm("Are you sure you want to delete this user?")) { try { await axios.delete(`http://localhost:5000/api/auth/users/${id}`); alert("User deleted successfully!"); fetchUsers(); } catch (error) { alert("Delete failed: " + error.response?.data?.message); } } };

  const filteredUsers = users.filter((user) => user.username.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div>
      <h2>{editingUser ? "Edit User" : "Register User"}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
        <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$" />
        <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required>
          <option value="trainee">trainee</option>
          <option value="trainer">trainer</option>
          <option value="admin">admin</option>
          <option value="focal person">focal person</option>
           <option value="training superviser">training superviser</option>
        <option value="audit">audit</option>
        <option value="certefcate approver">certefcate approver</option>
        </select>
        <button type="submit">{editingUser ? "Update" : "Register"}</button>
      </form>
      <h3>Users List</h3>
      <input type="text" placeholder="Filter users" value={filter} onChange={(e) => setFilter(e.target.value)} className="form-control form-control-sm mb-2" />
      <table className="table table-bordered table-striped">
        <thead className="bg-primary text-white">
          <tr><th>#</th><th>Username</th><th>Email</th><th>Role</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {filteredUsers.length === 0 ? (
            <tr><td colSpan="5" className="text-center text-muted">No users match the filter</td></tr>
          ) : (
            filteredUsers.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <FaEdit className="text-primary me-2" style={{ cursor: "pointer" }} onClick={() => handleEdit(user)} />
                  <FaTrash className="text-danger" style={{ cursor: "pointer" }} onClick={() => handleDelete(user._id)} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Register;
