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
  const [successMessage, setSuccessMessage] = useState(""); // To show success confirmation

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (moduleName.trim()) {
        // Send the request to the backend to add the module
        await axios.post("/api/modules", { module_name: moduleName });
        
        // Set the success message upon successful module addition
        setSuccessMessage("Module added successfully!");
        setModuleName(""); // Clear input after successful submission
        setError(null); // Clear any previous errors

        // Refresh the page after a short delay to show success message briefly
        setTimeout(() => {
          window.location.reload();
        }, 2000); // Reloads the page after 2 seconds
      }
    } catch (err) {
      setError("Failed to add module. Please try again."); // Handle errors
      setSuccessMessage(""); // Clear any success message in case of error
    }
  };

  const handleCancel = () => {
    // Refresh the page to terminate the action and reset the form
    window.location.reload();
  };

  return (
    <Form onSubmit={handleSubmit} className="p-3 border rounded shadow-sm bg-light">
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
      <div className="d-flex justify-content-between">
        <Button variant="primary" type="submit">
          Submit
        </Button>
        <Button variant="secondary" type="button" onClick={handleCancel}>
          Cancel
        </Button>
      </div>
      {successMessage && (
        <Alert variant="success" className="mt-3">
          {successMessage}
        </Alert>
      )}
      {error && (
        <Alert variant="danger" className="mt-3">
          {error}
        </Alert>
      )}
    </Form>
  );
};

export default AddModule;


