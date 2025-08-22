// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "../../styles/LoginPage.css"; // Import CSS for styling

// const Login = ({ setIsAuthenticated }) => {
//   const [form, setForm] = useState({ username: "", password: "" });
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

 
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       console.log("Sending login data:", form);
    
// const response = await axios.post(
//   "http://localhost:5000/api/auth/login",
//   {
//     username: form.username.trim(),
//     password: form.password
//   }
// );



//       const { token, user } = response.data;

//       // Save token and user info
//       sessionStorage.setItem("token", token);
//       sessionStorage.setItem("user", JSON.stringify(user));
//       localStorage.setItem("token", token);
      
//       setIsAuthenticated(true);

//       // Redirect based on role
//       switch (user.role) {
//         case "admin":
//           navigate("/menu");
//           break;
//         case "trainer":
//           navigate("/trainer-dashboard");
//           break;
//         case "trainee":
//           navigate("/trainee-dashboard");
//           break;
//         default:
//           navigate("/menu"); // fallback
//       }
//       // 💡 Force reload after navigation to fully reset app context
//       setTimeout(() => {
//         window.location.reload();
//       }, 100); // Slight delay to allow navigation before reload
//     } catch (error) {
//       setError("Login failed: " + (error.response?.data?.message || "Please try again."));
//     }
//   };
//   return (
//     <div className="login-container">
//       {/* Logo and Title */}
//       <div className="login-header">
//         <img src="/mof.png" alt="Company Logo" className="logo" />
//         <h2 className="title">IFMIS - Training Management System /ITMS/</h2>
//       </div>

//       {/* Login Form */}
//       <div className="login-form">
//         <h2>Login</h2>
//         {error && <p className="error-message">{error}</p>}
//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             placeholder="Username"
//             value={form.username}
//             onChange={(e) => setForm({ ...form, username: e.target.value })}
//             required
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             required
//           />
//           <button type="submit">Login</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;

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
      console.log("Sending login data:", form);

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

      // Display trainer full name in English in console for debug
      if (user.trainer_id) {
        console.log(
          "Trainer Full Name:",
          `${user.trainer_id.first_name.en} ${user.trainer_id.middle_name.en} ${user.trainer_id.last_name.en}`
        );
      }

      // Redirect based on role
      switch (user.role.toLowerCase()) {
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

      // Force reload after navigation to reset app context
      setTimeout(() => {
        window.location.reload();
      }, 100);
    } catch (error) {
      setError(
        "Login failed: " + (error.response?.data?.message || "Please try again.")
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
