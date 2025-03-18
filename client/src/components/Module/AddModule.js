import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import axios from "axios";

const AddModule = ({ onAdd }) => {
  const [moduleNameEn, setModuleNameEn] = useState("");
  const [moduleNameAm, setModuleNameAm] = useState("");
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (moduleNameEn.trim() && moduleNameAm.trim()) {
        await axios.post("/api/modules", {
          module_name: { en: moduleNameEn, am: moduleNameAm },
        });

        setSuccessMessage("Module added successfully!");
        setModuleNameEn("");
        setModuleNameAm("");
        setError(null);

        setTimeout(() => {
          window.location.reload();
        }, 2000);
      }
    } catch (err) {
      setError("Failed to add module. Please try again.");
      setSuccessMessage("");
    }
  };

  const handleCancel = () => {
    window.location.reload();
  };

  return (
    <Form onSubmit={handleSubmit} className="p-3 border rounded shadow-sm bg-light">
      <Form.Group className="mb-3" controlId="moduleNameInputEn">
        
        <Form.Control
          type="text"
          placeholder="Enter Module Name"
          value={moduleNameEn}
          onChange={(e) => setModuleNameEn(e.target.value)}
          required
        />
      </Form.Group>
      
      <Form.Group className="mb-3" controlId="moduleNameInputAm">
        
        <Form.Control
          type="text"
          placeholder="የሞዱል ስም ያስገቡ"
          value={moduleNameAm}
          onChange={(e) => setModuleNameAm(e.target.value)}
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



