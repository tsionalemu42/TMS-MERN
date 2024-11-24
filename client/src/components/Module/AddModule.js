// import React, { useState } from 'react';
// import axios from 'axios';

// const AddModule = ({ onAdd }) => {
//     const [moduleName, setModuleName] = useState('');

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         if (moduleName) {
//             await axios.post('/api/modules', { module_name: moduleName });
//             onAdd();
//             setModuleName(''); // Reset the input field
//         }
//     };

//     return (
//         <form onSubmit={handleSubmit}>
//             <input
//                 type="text"
//                 placeholder="Module Name"
//                 value={moduleName}
//                 onChange={(e) => setModuleName(e.target.value)}
//                 required
//             />
//             <button type="submit">Add Module</button>
//         </form>
//     );
// };

// export default AddModule;

import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import axios from "axios";

const AddModule = ({ onAdd }) => {
  const [moduleName, setModuleName] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (moduleName.trim()) {
        await axios.post("/api/modules", { module_name: moduleName });
        setModuleName(""); // Clear input after successful submission
        setError(null); // Clear any previous errors
        onAdd(); // Trigger the callback for parent update
      }
    } catch (err) {
      setError("Failed to add module. Please try again."); // Handle errors
    }
  };

  return (
    <Form
      onSubmit={handleSubmit}
      className="p-3 border rounded shadow-sm bg-light"
    >
      <Form.Group className="mb-3" controlId="moduleNameInput">
        <Form.Label>Module Name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter Module Name"
          value={moduleName}
          onChange={(e) => setModuleName(e.target.value)}
          required
        />
      </Form.Group>
      <Button variant="primary" type="submit">
        Add Module
      </Button>
      {error && (
        <Alert variant="danger" className="mt-3">
          {error}
        </Alert>
      )}
    </Form>
  );
};

export default AddModule;
