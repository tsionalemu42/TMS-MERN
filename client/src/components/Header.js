// import React from "react";
// import { Navbar, Nav, NavDropdown, Container } from "react-bootstrap";
// import { useNavigate } from "react-router-dom"; // Import useNavigate
// //import axios from "axios";
// import logout from "../services/authService"; // added for the logout

// //import logout from "../services/authService"; // Import the logout function

// const Header = ({ setIsAuthenticated }) => {
//   const navigate = useNavigate(); // Hook for navigation

//   const handleLogout = async (e) => {
//     e.preventDefault();
//     await logout(setIsAuthenticated, navigate);
//   };
//   //   try {
//   //     await axios.post("http://localhost:5000/api/auth/logout"); // Call backend logout
//   //     sessionStorage.clear(); // Clear session storage
//   //     navigate("/login"); // Redirect to login page
//   //   } catch (error) {
//   //     console.error("Logout failed:", error.response?.data?.message || error.message);
//   //   }
//   // };

//   //the second option
//   //   try {
//   //     const response = await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
//   //     console.log("Logout response:", response.data); // Debugging
//   //     sessionStorage.removeItem("user");
//   //     sessionStorage.clear();
//   //     setIsAuthenticated(false);
//   //     navigate("/login");
//   //   } catch (error) {
//   //     console.error("Logout failed", error);
//   //   }
//   // };

//   return (
//     <Navbar bg="light" expand="lg" sticky="top">
//       <Container>
//         {/* Logo and Dashboard Brand */}
//         <Navbar.Brand href="/" className="d-flex align-items-center">
//           <img
//             src="mof.png" // Replace with the actual path to your logo
//             alt="Company Logo"
//             style={{ width: "40px", height: "40px", marginRight: "10px" }} // Adjust size as needed
//           />
//           <span
//             style={{ fontSize: "1.3rem", fontWeight: "bold", color: "#333" }}
//           >
//             IFMIS - Training Management System/ITMS/
//           </span>
//         </Navbar.Brand>

//         <Navbar.Toggle aria-controls="basic-navbar-nav" />
//         <Navbar.Collapse id="basic-navbar-nav">
//           <Nav className="ms-auto">
         

//             <NavDropdown
//               title="Settings"
//               id="basic-nav-dropdown"
//               style={{ fontSize: "1rem", fontWeight: "500" }}
//             >
             
//               <NavDropdown.Item href="/settings" style={{ color: "#333" }}>
//                 Account Settings
//               </NavDropdown.Item>
//               <NavDropdown.Divider />
//               {/* <NavDropdown.Item href="/logout" style={{ color: "#333" }}>
//                 Logout
//               </NavDropdown.Item> */}
//               <NavDropdown.Item
//                 as="button"
//                 onClick={handleLogout}
//                 style={{ color: "#333", background: "none", border: "none" }}
//               >
//                 Logout
//               </NavDropdown.Item>
//             </NavDropdown>
//           </Nav>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// };

// export default Header;

import React, { useEffect, useState } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import logout from "../services/authService";

const Header = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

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
              variant="outline-danger"
              size="sm"
              onClick={handleLogout}
              style={{ fontSize: "0.9rem" }}
            >
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;

