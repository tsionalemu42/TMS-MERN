import React, { useEffect, useState } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import logout from "../services/authService";
import ChangePassword from "./ChangePassword"; // import new component

const Header = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showChangePassword, setShowChangePassword] = useState(false);


  useEffect(() => {
    const storedUser = JSON.parse(sessionStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const handleLogout = async (e) => {
    e.preventDefault();
    await logout(setIsAuthenticated, navigate);
  };

  return (
    <Navbar bg="light" expand="lg" sticky="top">
      <Container>
        {/* Logo and Title */}
        <Navbar.Brand href="/" className="d-flex align-items-center">
          <img
            src="mof.png"
            alt="Company Logo"
            style={{ width: "40px", height: "40px", marginRight: "10px" }}
          />
          <span style={{ fontSize: "1.3rem", fontWeight: "bold", color: "#333" }}>
            IFMIS - Training Management System /ITMS/
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className="align-items-center">
            {user && (
              <span style={{ marginRight: "15px", fontSize: "0.95rem", color: "#333" }}>
                👤 <strong>{user.username}</strong> |{" "}
                <em style={{ color: "#555" }}>{user.role}</em>
              </span>
            )}
             <Button
              variant="outline-primary"
              size="sm"
              onClick={() => setShowChangePassword(!showChangePassword)}
              style={{ fontSize: "0.9rem", marginRight: "5px" }}
            >
              Change Password
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={handleLogout}
              style={{ fontSize: "0.9rem" }}
            >
              Logout
            </Button>
            {showChangePassword && user && (
              <ChangePassword
                user={user}
                onClose={() => setShowChangePassword(false)}
              />
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;

