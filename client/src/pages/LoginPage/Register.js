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


import React, { useState, useEffect } from "react";
import axios from "axios";

const Register = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "Trainee",
    trainer_id: "",
  });
  const [trainers, setTrainers] = useState([]);
  const [users, setUsers] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/trainers");
      setTrainers(res.data);
    } catch (err) {
      console.error("Error fetching trainers:", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      if (editingIndex !== null) {
        // If password is empty during edit, remove it from form before sending
        const updatedForm = { ...form };
        if (!updatedForm.password) delete updatedForm.password;

        await axios.patch(
          `http://localhost:5000/api/auth/users/${users[editingIndex]._id}`,
          updatedForm
        );
        setMessage("User updated successfully!");
      } else {
        await axios.post("http://localhost:5000/api/auth/register", form);
        setMessage("User registered successfully!");
      }

      setForm({ username: "", password: "", role: "Trainee", trainer_id: "" });
      setEditingIndex(null);
      fetchUsers();

      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Error saving user");
      setTimeout(() => setError(""), 5000);
    }
  };

  const handleEdit = (index) => {
    const user = users[index];
    setForm({
      username: user.username,
      password: "", // password left empty during edit
      role: user.role,
      trainer_id: user.trainer_id?._id || "",
    });
    setEditingIndex(index);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/auth/users/${id}`);
      setMessage("User deleted successfully!");
      fetchUsers();
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setError("Error deleting user");
      setTimeout(() => setError(""), 5000);
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center" }}>
        {editingIndex !== null ? "Edit User" : "Register User"}
      </h2>

      {/* Popup Messages */}
      {message && <div style={{ color: "green", marginBottom: "10px" }}>{message}</div>}
      {error && <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>}

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          marginBottom: "20px",
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required={editingIndex === null} // required only for new registration
          disabled={editingIndex !== null} // disabled during edit
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        >
          <option value="Admin">Admin</option>
          <option value="Trainer">Trainer</option>
          <option value="Trainee">Trainee</option>
          <option value="Supervisor">Supervisor</option>
          <option value="Focal Person">Focal Person</option>
        </select>
        <select
          name="trainer_id"
          value={form.trainer_id}
          onChange={handleChange}
          required
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        >
          <option value="">Select Trainer</option>
          {trainers.map((trainer) => (
            <option key={trainer._id} value={trainer._id}>
              {trainer.first_name.en} {trainer.middle_name.en} {trainer.last_name.en}
            </option>
          ))}
        </select>

        <button
          type="submit"
          style={{
            gridColumn: "span 2",
            padding: "10px",
            borderRadius: "4px",
            border: "none",
            backgroundColor: "#4CAF50",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          {editingIndex !== null ? "Update" : "Register"}
        </button>
      </form>

      {/* User List */}
      <h3 style={{ textAlign: "center", marginBottom: "10px" }}>User List</h3>
      <div style={{ border: "1px solid #ccc", borderRadius: "8px", overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead style={{ backgroundColor: "#f0f0f0" }}>
            <tr>
              <th style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>Username</th>
              <th style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>Role</th>
              <th style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>Trainer Full Name</th>
              <th style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, idx) => (
              <tr key={u._id}>
                <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{u.username}</td>
                <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{u.role}</td>
                <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
                  {u.trainer_id
                    ? `${u.trainer_id.first_name?.en || ""} ${u.trainer_id.middle_name?.en || ""} ${u.trainer_id.last_name?.en || ""}`
                    : "N/A"}
                </td>
                <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
                  <button onClick={() => handleEdit(idx)} style={{ marginRight: "5px" }}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(u._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Register;





