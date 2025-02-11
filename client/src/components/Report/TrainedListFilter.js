import { Card, Button, Form } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { debounce } from "lodash";

const TrainedListFilter = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    organization: "",
    traineeName: "",
    startDate: null,
    endDate: null,
  });
  const [organizations, setOrganizations] = useState([]);

  // Fetch organizations on mount
  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        const response = await axios.get("/api/organizations");
        setOrganizations(response.data);
      } catch (error) {
        console.error("Error fetching organizations:", error);
      }
    };
    fetchOrganizations();
  }, []);

  // Debounced search function (waits 500ms after typing)
  const debouncedSearch = debounce(() => onFilter(filters), 500);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    debouncedSearch();
  };

  const handleClearFilters = () => {
    setFilters({
      organization: "",
      traineeName: "",
      startDate: null,
      endDate: null,
    });
    onFilter({}); // Fetch data with no filters
  };

  return (
    <Card className="mb-4">
      <Card.Body>
        <h2 className="text-xl font-semibold mb-3">Filters</h2>
        <div className="d-flex flex-wrap align-items-end gap-3">
          {/* Organization Dropdown */}
          <Form.Group style={{ minWidth: "200px" }}>
            <Form.Label>Organization</Form.Label>
            <Form.Control
              as="select"
              value={filters.organization}
              onChange={(e) =>
                handleFilterChange("organization", e.target.value)
              }
            >
              <option value="">All</option>
              {organizations.map((org) => (
                <option key={org._id} value={org._id}>
                  {org.org_name_eng}
                </option>
              ))}
            </Form.Control>
          </Form.Group>

          {/* Trainee Name Input */}
          <Form.Group style={{ minWidth: "180px" }}>
            <Form.Label>Trainee Name</Form.Label>
            <Form.Control
              type="text"
              value={filters.traineeName}
              onChange={(e) =>
                handleFilterChange("traineeName", e.target.value)
              }
              placeholder="Enter name"
            />
          </Form.Group>

          {/* Schedule Date Range Picker */}
          <Form.Group>
            <Form.Label>Schedule Date</Form.Label>
            <div className="d-flex gap-2">
              <DatePicker
                selected={filters.startDate}
                onChange={(date) => handleFilterChange("startDate", date)}
                className="form-control"
                placeholderText="Start Date"
              />
              <DatePicker
                selected={filters.endDate}
                onChange={(date) => handleFilterChange("endDate", date)}
                className="form-control"
                placeholderText="End Date"
              />
            </div>
          </Form.Group>

          {/* Buttons */}
          <Button onClick={() => onFilter(filters)} className="btn-primary">
            Search
          </Button>
          <Button onClick={handleClearFilters} className="btn-secondary">
            Clear
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default TrainedListFilter;
