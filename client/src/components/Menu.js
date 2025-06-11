
import React, { useState } from "react";
import { Nav, Collapse, Button } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { FaFileAlt } from "react-icons/fa";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCertificate } from "@fortawesome/free-solid-svg-icons";
import {
  House,
  Grid,
  People,
  PersonBadge,
  List,
  Building,
  Clipboard,
  Calendar,
  CardChecklist,
  ChevronDown,
} from "react-bootstrap-icons";

const user = JSON.parse(sessionStorage.getItem("user"));
const role = user?.role;

const Menu = () => {
  const [openGroups, setOpenGroups] = useState({});

  const toggleGroup = (group) => {
    setOpenGroups((prevState) => ({
      ...prevState,
      [group]: !prevState[group],
    }));
  };

  // Define all menu items
  const menuItems = [

    { path: "/", label: "Dashboard", icon: <House className="me-2" />, roles: ["trainer", "trainee","admin","focal person","training superviser","audit","certefcate approver"] },
    { path: "/requests", label: "Requests", icon: <Clipboard className="me-2" />, roles: ["admin","training superviser"] },
    { path: "/schedules", label: "Schedules", icon: <Calendar className="me-2" />, roles: ["admin","training superviser"] },
    { path: "/enrollments/:scheduleId", label: "Enrollments", icon: <CardChecklist className="me-2" />, roles: ["admin","trainer","training superviser"] },
    { path: "/formats/:scheduleId", label: "Formats", icon: <FaFileAlt className="me-2" />, roles: ["admin","training superviser"] },

    {
      group: "Setup",
      items: [
        { path: "/organizations", label: "Organizations", icon: <Building className="me-2" />, roles: ["admin","training superviser"] },
        { path: "/register", label: "User Register", icon: <FaFileAlt className="me-2" />, roles: ["admin"] },
        { path: "/modules", label: "Modules", icon: <Grid className="me-2" />, roles: ["admin","training superviser"] },
        { path: "/trainees", label: "Trainees", icon: <PersonBadge className="me-2" />, roles: ["admin","training superviser"] },
        { path: "/roles", label: "Roles", icon: <List className="me-2" />, roles: ["admin","training superviser"] },
        { path: "/trainers", label: "Trainers", icon: <People className="me-2" />, roles: ["admin","training superviser"] },
        { path: "/trainingCenters", label: "Training Centers", icon: <Building className="me-2" />, roles: ["admin","training superviser"] },
      ],
    },
    {
      group: "Report",
      items: [

        { path: "/reports/checkSelector", label: "Check Selector Here", icon: <PersonBadge className="me-2" />, roles: ["trainer", "trainee","admin","focal person","training superviser","audit","certefcate approver"] },
        { path: "/reports/trainingsReport", label: "Trainings Report", icon: <PersonBadge className="me-2" />, roles: ["trainer", "trainee","admin","focal person","training superviser","audit","certefcate approver"] },
        { path: "/reports/consolidatedReport", label: "Consolidated Report", icon: <PersonBadge className="me-2" />, roles: ["trainer", "trainee","admin","focal person","training superviser","audit","certefcate approver"] },
        { path: "/reports/detailedConsolidatedReport", label: "Detailed Consolidated Report", icon: <PersonBadge className="me-2" />, roles: ["trainer", "trainee","admin","focal person","training superviser","audit","certefcate approver"] },
        { path: "/reportconsolidate", label: "Consolidate Year", icon: <PersonBadge className="me-2" />, roles: ["trainer", "trainee","admin","focal person","training superviser","audit","certefcate approver"] },
        { path: "/reporttrained", label: "Trained List", icon: <PersonBadge className="me-2" />, roles: ["trainer", "trainee","admin","focal person","training superviser","audit","certefcate approver"] },
        { path: "/reportschedule", label: "Schedule Report", icon: <Calendar className="me-2" />, roles: ["trainer", "trainee","admin","focal person","training superviser","audit","certefcate approver"] },
        { path: "/ReportConsolidatePB", label: "Consolidated Report by Public Budy", icon: <Calendar className="me-2" />, roles: ["trainer", "trainee","admin","focal person","training superviser","audit","certefcate approver"] },
      ],
    },
    { path: "/certificates", label: "Certifications", icon: <FontAwesomeIcon icon={faCertificate} className="me-2" />, roles: ["admin","training superviser"] },
    { path: "/certificatesapproval", label: "Certificate Approval", icon: <FontAwesomeIcon icon={faCertificate} className="me-2" />, roles: ["certefcate approver"] },

  ];

  // Filter items based on role
  const filteredMenuItems = menuItems
    .map((item) => {
      if (item.group && item.items) {
        const visibleItems = item.items.filter((sub) => !sub.roles || sub.roles.includes(role));
        return visibleItems.length > 0 ? { ...item, items: visibleItems } : null;
      } else {
        return !item.roles || item.roles.includes(role) ? item : null;
      }
    })
    .filter(Boolean); // Remove nulls

  return (
    <Nav
      className="flex-column vh-100 p-3 bg-light"
      style={{
        width: "250px",
        position: "fixed",
        top: "60px",

        backgroundColor: "#f8f9fa",
        color: "#333",

        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxHeight: "calc(100vh - 60px)",
          overflowY: "auto",
        }}
      >
        {filteredMenuItems.map((item, index) =>
          item.group ? (
            <div key={index}>
              <Button
                onClick={() => toggleGroup(item.group)}
                aria-controls={`${item.group}-collapse`}
                aria-expanded={openGroups[item.group] || false}
                variant="link"
                className="d-flex align-items-center text-black mb-2"
                style={{
                  textDecoration: "none",
                  width: "100%",
                  justifyContent: "space-between",
                  background: "none",
                  border: "none",
                  padding: "0.5rem 1rem",
                }}
              >
                <span className="d-flex align-items-center">
                  <ChevronDown
                    className="me-2"
                    style={{
                      transform: openGroups[item.group] ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s",
                    }}
                  />
                  {item.group}
                </span>
              </Button>
              <Collapse in={openGroups[item.group]}>
                <div
                  id={`${item.group}-collapse`}
                  style={{
                    marginLeft: "1rem",
                    borderLeft: "2px solid #ddd",
                    paddingLeft: "0.5rem",
                  }}
                >
                  {item.items.map((groupItem, groupIndex) => (
                    <NavLink
                      to={groupItem.path.replace(":scheduleId", "1")}
                      key={groupIndex}
                      className={({ isActive }) =>
                        `d-flex align-items-center mb-2 px-3 py-2 rounded ${
                          isActive ? "bg-secondary text-black" : "text-black"
                        }`
                      }
                      style={{ textDecoration: "none" }}
                    >
                      {groupItem.icon}
                      {groupItem.label}
                    </NavLink>
                  ))}
                </div>
              </Collapse>
            </div>
          ) : (
            <NavLink
              to={item.path.replace(":scheduleId", "1")}
              key={index}
              className={({ isActive }) =>
                `d-flex align-items-center mb-2 px-3 py-2 rounded ${
                  isActive ? "bg-secondary text-black" : "text-black"
                }`
              }
              style={{ textDecoration: "none" }}
            >
              {item.icon}
              {item.label}
            </NavLink>
          )
        )}
      </div>
    </Nav>
  );
};

export default Menu;
