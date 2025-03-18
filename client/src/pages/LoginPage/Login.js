// import { useState } from "react";
// import axios from "axios";

// const Login = () => {
//   const [form, setForm] = useState({ username: "", password: "" });
//   const [userData, setUserData] = useState(null); // Store logged-in user data

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post("http://localhost:5000/api/auth/login", form);

//       alert("Login successful!");
//       console.log("User Data:", response.data.user); // Debugging line
//       setUserData(response.data.user); // Save user data including role
//     } catch (error) {
//       alert("Login failed: " + error.response?.data?.message);
//     }
//   };

//   return (
//     <div style={{ display: "flex", flexDirection: "column", alignItems: "center", height: "100vh", justifyContent: "center" }}>
//       <h2>Login</h2>
//       <form
//         onSubmit={handleSubmit}
//         style={{ display: "flex", flexDirection: "column", width: "300px", gap: "10px" }} // Vertical alignment
//       >
//         <input
//           type="text"
//           placeholder="Username"
//           onChange={(e) => setForm({ ...form, username: e.target.value })}
//           style={{ padding: "8px", fontSize: "16px" }}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//           style={{ padding: "8px", fontSize: "16px" }}
//         />

//         {userData && (
//           <div style={{ textAlign: "center", marginTop: "10px" }}>
//             <h3>Welcome, {userData.username}!</h3>
//             <p><strong>Role:</strong> {userData.role}</p>
//           </div>
//         )}

//         <button type="submit" style={{ padding: "10px", fontSize: "16px", backgroundColor: "#007bff", color: "white", border: "none", cursor: "pointer" }}>
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;

//The second correct code

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const Login = ({ setIsAuthenticated }) => {
//   const [form, setForm] = useState({ username: "", password: "" });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const response = await axios.post("http://localhost:5000/api/auth/login", form);

//       sessionStorage.setItem("user", JSON.stringify(response.data.user));
//       setIsAuthenticated(true);

//       alert("Login successful!");
//       //navigate("/dashboard"); // Navigate to Dashboard
//       navigate("/menu"); // Navigate to Dashboard
//     } catch (error) {
//       setError("Login failed: " + (error.response?.data?.message || "Please try again."));
//     }
//   };

//   return (
//     <div style={{ display: "flex", flexDirection: "column", alignItems: "center", height: "100vh", justifyContent: "center" }}>
//       <h2>Login</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", width: "300px", gap: "10px" }}>
//         <input
//           type="text"
//           placeholder="Username"
//           onChange={(e) => setForm({ ...form, username: e.target.value })}
//           style={{ padding: "8px", fontSize: "16px" }}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//           style={{ padding: "8px", fontSize: "16px" }}
//         />
//         <button type="submit" style={{ padding: "10px", fontSize: "16px", backgroundColor: "#007bff", color: "white", border: "none", cursor: "pointer" }}>
//           Login
//         </button>
//       </form>
//     </div>
//   );

// };

// export default Login;

//OPtion 3 logo and title on the middle

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../../styles/LoginPage.css"; // Import CSS for styling

const Login = ({ setIsAuthenticated }) => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      // Store the actual token from the server in both storages
      sessionStorage.setItem("token", response.data.token);
      localStorage.setItem("token", response.data.token);

      sessionStorage.setItem("user", JSON.stringify(response.data.user));
      setIsAuthenticated(true);

      navigate("/menu"); // Navigate to Menu
    } catch (error) {
      setError(
        "Login failed: " +
          (error.response?.data?.message || "Please try again.")
      );
    }
  };

  return (
    <div className="login-container">
      {/* Logo and Title */}
      <div className="login-header">
        <img src="/mof.png" alt="Company Logo" className="logo" />
        <h2 className="title">IFMIS - Training Management System /ITMS/</h2>
      </div>

      {/* Login Form */}
      <div className="login-form">
        <h2>Login</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import Header from "../../components/Header"; // Corrected import path

// const Login = ({ setIsAuthenticated }) => {
//   const [form, setForm] = useState({ username: "", password: "" });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       const response = await axios.post("http://localhost:5000/api/auth/login", form);

//       sessionStorage.setItem("user", JSON.stringify(response.data.user));
//       setIsAuthenticated(true);

//       alert("Login successful!");
//       navigate("/menu"); // Navigate to Dashboard
//     } catch (error) {
//       setError("Login failed: " + (error.response?.data?.message || "Please try again."));
//     }
//   };

//   return (
//     <div>
//       <Header /> {/* Include Header component at the top */}

//       <div className="login-container">
//         <h2>Login</h2>
//         {error && <p style={{ color: "red" }}>{error}</p>}
//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Username"
//             onChange={(e) => setForm({ ...form, username: e.target.value })}
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//           />
//           <button type="submit">Login</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;
