import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import logout from "../../services/authService";

const Logout = ({ setIsAuthenticated }) => {
    const navigate = useNavigate();
  
    useEffect(() => {
      logout(setIsAuthenticated, navigate);
    }, [navigate, setIsAuthenticated]);
  
    return null;
  };

export default Logout;
