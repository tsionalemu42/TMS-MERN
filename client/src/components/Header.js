import React from "react";
import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";

const Header = () => {
  return (
    <Navbar bg="light" expand="lg" sticky="top">
      <Container>
        {/* Logo and Dashboard Brand */}
        <Navbar.Brand href="/" className="d-flex align-items-center">
          <img
            src="mof.png" // Replace with the actual path to your logo
            alt="Company Logo"
            style={{ width: "40px", height: "40px", marginRight: "10px" }} // Adjust size as needed
          />
          <span
            style={{ fontSize: "1.3rem", fontWeight: "bold", color: "#333" }}
          >
            IFMIS - Training Management System/ITMS/
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link
              href="/home"
              style={{ color: "#333", fontSize: "1rem", fontWeight: "500" }}
            >
              Home
            </Nav.Link>
            <Nav.Link
              href="/reports"
              style={{ color: "#333", fontSize: "1rem", fontWeight: "500" }}
            >
              Reports
            </Nav.Link>
            <NavDropdown
              title="Settings"
              id="basic-nav-dropdown"
              style={{ fontSize: "1rem", fontWeight: "500" }}
            >
              <NavDropdown.Item href="/profile" style={{ color: "#333" }}>
                Profile
              </NavDropdown.Item>
              <NavDropdown.Item href="/settings" style={{ color: "#333" }}>
                Account Settings
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="/logout" style={{ color: "#333" }}>
                Logout
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
