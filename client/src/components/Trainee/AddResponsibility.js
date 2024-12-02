import React, { useState, useEffect } from "react";
import axios from "axios";

const AddResponsibility = ({ traineeId, onSubmit }) => {
  const [responsibility, setResponsibility] = useState({
    organization_id: "",
    responsibility: "",
    description: "",
  });
  const [organizations, setOrganizations] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("Trainee ID:", traineeId); // Debug traineeId
    if (!traineeId) {
      setError("Trainee ID is required to add a responsibility.");
      return;
    }

    const fetchOrganizations = async () => {
      try {
        const response = await axios.get("/api/organizations");
        setOrganizations(response.data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching organizations:", error);
        setError("Failed to load organizations. Please try again.");
        setIsLoading(false);
      }
    };
    fetchOrganizations();
  }, [traineeId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setResponsibility({ ...responsibility, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!traineeId) return; // Prevent submission if traineeId is missing

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await axios.post(
        `/api/trainees/${traineeId}/add-responsibility`,
        {
          organization_id: responsibility.organization_id,
          responsibility: responsibility.responsibility,
          description: responsibility.description,
        }
      );
      console.log("Responsibility added:", response.data);
      onSubmit();
      setResponsibility({
        organization_id: "",
        responsibility: "",
        description: "",
      });
    } catch (error) {
      console.error("Error adding responsibility:", error);
      setError("Failed to add responsibility. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!traineeId) {
    return (
      <p style={{ color: "red" }}>
        Trainee ID is required to add a responsibility.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div>
        <label htmlFor="organization_id">Organization:</label>
        {isLoading ? (
          <p>Loading organizations...</p>
        ) : (
          <select
            id="organization_id"
            name="organization_id"
            value={responsibility.organization_id}
            onChange={handleChange}
            required
          >
            <option value="">Select an organization</option>
            {organizations.map((org) => (
              <option key={org._id} value={org._id}>
                {org.org_name_eng}
              </option>
            ))}
          </select>
        )}
      </div>
      <div>
        <label htmlFor="responsibility">Responsibility:</label>
        <input
          type="text"
          id="responsibility"
          name="responsibility"
          value={responsibility.responsibility}
          onChange={handleChange}
          placeholder="Enter responsibility"
          required
        />
      </div>
      <div>
        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          name="description"
          value={responsibility.description}
          onChange={handleChange}
          placeholder="Provide additional details (optional)"
        />
      </div>
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
};

export default AddResponsibility;
