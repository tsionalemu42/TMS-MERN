//import axios from "axios";

const logout = (setIsAuthenticated, navigate) => {
  localStorage.removeItem("token"); // Remove token
  localStorage.removeItem("user"); // Remove user details
  sessionStorage.clear(); // Clear session storage

  setIsAuthenticated(false); // Update authentication state
  navigate("/login"); // Redirect to login page
};

export default logout;
