

// import React from "react";
// import { Container, Row, Col } from "react-bootstrap";

// const Footer = () => {
//   return (
//     <footer className="bg-dark text-light py-4">
//       <Container>
//         <Row>
//           <Col md={6}>
//             <h5>Training Management System</h5>
//             <p>© {new Date().getFullYear()} All rights reserved.</p>
//           </Col>
//           <Col md={6} className="text-md-end">
//             <a href="#privacy" className="text-light me-3">
//               Privacy Policy
//             </a>
//             <a href="#terms" className="text-light">
//               Terms of Service
//             </a>
//           </Col>
//         </Row>
//       </Container>
//     </footer>
//   );
// };

// export default Footer;


import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
    return (
        <footer className="bg-light text-center text-lg-start">
            <Container className="p-3">
                <p align ="right">© {new Date().getFullYear()} MOF. All Rights Reserved.</p>
            </Container>
        </footer>
    );
};

export default Footer;
