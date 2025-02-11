import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logout from "../../services/authService";

// const Logout = ({ setIsAuthenticated }) => {
//   const navigate = useNavigate();

//   useEffect(() => {
//     // Remove user session data
//     sessionStorage.removeItem("user");

//     // Update authentication state
//     setIsAuthenticated(false);

//     // Redirect to login page
//     navigate("/login");
//   }, [navigate, setIsAuthenticated]);

//   return null; // No UI needed, just redirects
// };

const Logout = ({ setIsAuthenticated }) => {
    const navigate = useNavigate();
  
    useEffect(() => {
      logout(setIsAuthenticated, navigate);
    }, [navigate, setIsAuthenticated]);
  
    return null;
  };

export default Logout;
