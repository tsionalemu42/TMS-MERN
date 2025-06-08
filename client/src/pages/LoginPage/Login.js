
//OPtion 3 logo and title on the middle

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../../styles/LoginPage.css"; // Import CSS for styling

const Login = ({ setIsAuthenticated }) => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setError("");

  //   try {
  //     const response = await axios.post(
  //       "http://localhost:5000/api/auth/login",
  //       form
  //     );

  //     // Store the actual token from the server in both storages
  //     sessionStorage.setItem("token", response.data.token);
  //     localStorage.setItem("token", response.data.token);

  //     sessionStorage.setItem("user", JSON.stringify(response.data.user));
  //     setIsAuthenticated(true);

  //     navigate("/menu"); // Navigate to Menu
  //   } catch (error) {
  //     setError(
  //       "Login failed: " +
  //         (error.response?.data?.message || "Please try again.")
  //     );
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      console.log("Sending login data:", form);
      // const response = await axios.post(
      // "http://localhost:5000/api/auth/login", // ✅ Corrected path
      //   form
      // );
const response = await axios.post(
  "http://localhost:5000/api/auth/login",
  {
    username: form.username.trim(),
    password: form.password
  }
);



      const { token, user } = response.data;

      // Save token and user info
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      
      setIsAuthenticated(true);

      // Redirect based on role
      switch (user.role) {
        case "admin":
          navigate("/menu");
          break;
        case "trainer":
          navigate("/trainer-dashboard");
          break;
        case "trainee":
          navigate("/trainee-dashboard");
          break;
        default:
          navigate("/menu"); // fallback
      }
    } catch (error) {
      setError("Login failed: " + (error.response?.data?.message || "Please try again."));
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

