// import React from "react";

// const Footer = () => {
//   return (
//     <footer style={styles.footer}>
//       <p style={styles.text}>
//         © 2024 Training Management System. All rights reserved.
//       </p>
//     </footer>
//   );
// };

// const styles = {
//   footer: {
//     backgroundColor: "#333",
//     color: "#fff",
//     textAlign: "center",
//     padding: "10px 20px",
//     position: "fixed",
//     bottom: 0,
//     width: "100%",
//   },
//   text: {
//     margin: 0,
//     fontSize: "0.9rem",
//   },
// };

// export default Footer;

import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4">
      <Container>
        <Row>
          <Col md={6}>
            <h5>Training Management System</h5>
            <p>© {new Date().getFullYear()} All rights reserved.</p>
          </Col>
          <Col md={6} className="text-md-end">
            <a href="#privacy" className="text-light me-3">
              Privacy Policy
            </a>
            <a href="#terms" className="text-light">
              Terms of Service
            </a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
