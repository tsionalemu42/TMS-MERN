import { useState, useEffect } from "react";
import axios from "axios";

const Register = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "Trainee", // Default role
  });

  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  // Fetch all users on component mount
  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/auth/users");
      setUsers(response.data); // Assuming the response contains the list of users
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers(); // Call fetchUsers when the component is mounted
  }, []);

  // Handle form submission for registration or update
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     if (editingUser) {
  //       // Update existing user
  //       await axios.put(`http://localhost:5000/api/auth/users/${editingUser._id}`, form);
  //       alert("User updated successfully!");
  //     } else {
  //       // Register new user
  //       await axios.post("http://localhost:5000/api/auth/register", form);
  //       alert("Registration successful!");
  //     }
  //     setForm({ username: "", email: "", password: "", role: "Trainee" }); // Reset form
  //     setEditingUser(null); // Clear editing state
  //     fetchUsers(); // Re-fetch users after update/registration
  //   } catch (error) {
  //     alert("Action failed: " + error.response?.data?.message);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const formData = { 
      ...form, 
      role: form.role.toLowerCase() // Ensure role is lowercase before sending
    };
  
    try {
      if (editingUser) {
        // Update existing user
        await axios.put(`http://localhost:5000/api/auth/users/${editingUser._id}`, formData);
        alert("User updated successfully!");
      } else {
        // Register new user
        await axios.post("http://localhost:5000/api/auth/register", formData);
        alert("Registration successful!");
      }
      setForm({ username: "", email: "", password: "", role: "Trainee" }); // Reset form
      setEditingUser(null); // Clear editing state
      fetchUsers(); // Re-fetch users after update/registration
    } catch (error) {
      alert("Action failed: " + error.response?.data?.message);
    }
  };
  

  // Handle edit user
  const handleEdit = (user) => {
    setEditingUser(user);
    setForm({ username: user.username, email: user.email, password: "", role: user.role });
  };

  // Handle delete user
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/auth/users/${id}`);
      alert("User deleted successfully!");
      fetchUsers(); // Re-fetch users after delete
    } catch (error) {
      alert("Delete failed: " + error.response?.data?.message);
    }
  };

  return (
    <div>
      <h2>{editingUser ? "Edit User" : "Register User"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="trainee">trainee</option>
          <option value="trainer">trainer</option>
          <option value="admin">admin</option>
          <option value="user">user</option>
        </select>

        <button type="submit">{editingUser ? "Update" : "Register"}</button>
      </form>

      <h3>Users List</h3>
      <table className="user-table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>
                <button onClick={() => handleEdit(user)}>Edit</button>
                <button onClick={() => handleDelete(user._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <style jsx>{`
        table.user-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }

        th, td {
          padding: 8px 12px;
          text-align: left;
          border: 1px solid #ddd;
        }

        th {
          background-color: #f2f2f2;
        }

        tr:nth-child(even) {
          background-color: #f9f9f9;
        }

        tr:hover {
          background-color: #f1f1f1;
        }

        button {
          margin-right: 8px;
          padding: 6px 12px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
};

export default Register;




