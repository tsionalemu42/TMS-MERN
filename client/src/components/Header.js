// import React from "react";

// const Header = () => {
//   return (
//     <header style={styles.header}>
//       <h1 style={styles.title}>Training Management System</h1>
//     </header>
//   );
// };

// const styles = {
//   header: {
//     backgroundColor: "#333",
//     color: "#fff",
//     padding: "10px 20px",
//     textAlign: "center",
//     position: "sticky",
//     top: 0,
//     zIndex: 1000,
//   },
//   title: {
//     margin: 0,
//     fontSize: "1.5rem",
//   },
// };

// export default Header;

import React from "react";
import { Navbar, Container } from "react-bootstrap";

const Header = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand href="/"><h3 text-align="center">Training Management System</h3></Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default Header;
