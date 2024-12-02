// import React from "react";
// import { NavLink } from "react-router-dom";
// import { Nav } from "react-bootstrap";
// import {
//   House,
//   Grid,
//   People,
//   PersonBadge,
//   List,
//   Building,
//   Clipboard,
//   Calendar,
//   CardChecklist,
// } from "react-bootstrap-icons";

// const Menu = () => {
//   const menuItems = [
//     { path: "/", label: "Dashboard", icon: <House className="me-2" /> },
//     { path: "/modules", label: "Modules", icon: <Grid className="me-2" /> },
//     {
//       path: "/organizations",
//       label: "Organizations",
//       icon: <Building className="me-2" />,
//     },
//     {
//       path: "/trainees",
//       label: "Trainees",
//       icon: <PersonBadge className="me-2" />,
//     },
//     { path: "/roles", label: "Roles", icon: <List className="me-2" /> },
//     { path: "/trainers", label: "Trainers", icon: <People className="me-2" /> },
//     {
//       path: "/trainingCenters",
//       label: "Training Centers",
//       icon: <Building className="me-2" />,
//     },
//     {
//       path: "/requests",
//       label: "Requests",
//       icon: <Clipboard className="me-2" />,
//     },
//     {
//       path: "/schedules",
//       label: "Schedules",
//       icon: <Calendar className="me-2" />,
//     },
//     {
//       path: "/enrollments/:scheduleId",
//       label: "Enrollments",
//       icon: <CardChecklist className="me-2" />,
//     },
//   ];

//   return (
//     <Nav
//       className="flex-column bg-light vh-100 p-3"
//       style={{ width: "250px", position: "fixed", top: 0 }}
//     >
//       <h5 className="mb-4">Menu</h5>
//       {menuItems.map((item) => (
//         <Nav.Link
//           as={NavLink}
//           to={item.path.replace(":scheduleId", "1")} // Replace dynamic param with default for now
//           key={item.path}
//           className="d-flex align-items-center text-dark mb-3"
//           activeClassName="active"
//           style={{ textDecoration: "none" }}
//         >
//           {item.icon}
//           {item.label}
//         </Nav.Link>
//       ))}
//     </Nav>
//   );
// };

// export default Menu;

import React, { useState } from "react";
import { Nav, Collapse, Button } from "react-bootstrap";
import { NavLink } from "react-router-dom";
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

const Menu = () => {
  const [openGroup, setOpenGroup] = useState(false); // State for managing collapse

  const menuItems = [
    // Dashboard, Requests, Schedules, Enrollments without grouping
    { path: "/", label: "Dashboard", icon: <House className="me-2" /> },
    {
      path: "/requests",
      label: "Requests",
      icon: <Clipboard className="me-2" />,
    },
    {
      path: "/schedules",
      label: "Schedules",
      icon: <Calendar className="me-2" />,
    },
    {
      path: "/enrollments/:scheduleId",
      label: "Enrollments",
      icon: <CardChecklist className="me-2" />,
    },
    {
      group: "Setup",
      items: [
        {
          path: "/organizations",
          label: "Organizations",
          icon: <Building className="me-2" />,
        },
        { path: "/modules", label: "Modules", icon: <Grid className="me-2" /> },
        {
          path: "/trainees",
          label: "Trainees",
          icon: <PersonBadge className="me-2" />,
        },
        { path: "/roles", label: "Roles", icon: <List className="me-2" /> },
        {
          path: "/trainers",
          label: "Trainers",
          icon: <People className="me-2" />,
        },
        {
          path: "/trainingCenters",
          label: "Training Centers",
          icon: <Building className="me-2" />,
        },
      ],
    },
  ];

  return (
    <Nav
      className="flex-column vh-100 p-3"
      style={{
        width: "250px",
        position: "fixed",
        top: "60px", // Adjusted distance from the top
        backgroundColor: "#f8f9fa", // Light background color
        color: "#333", // Dark text for contrast
        paddingTop: "10px", // Internal padding for better spacing
      }}
    >
      <h5 className="mb-4" style={{ color: "#333" }}>
        
      </h5>
      {menuItems.map((item, index) =>
        item.group ? (
          <div key={index}>
            <Button
              onClick={() => setOpenGroup(!openGroup)}
              aria-controls="group-collapse"
              aria-expanded={openGroup}
              variant="link"
              className="d-flex align-items-center text-dark mb-2"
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
                    transform: openGroup ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s",
                  }}
                />
                {item.group}
              </span>
            </Button>
            <Collapse in={openGroup}>
              <div id="group-collapse">
                {item.items.map((groupItem) => (
                  <Nav.Link
                    as={NavLink}
                    to={groupItem.path.replace(":scheduleId", "1")}
                    key={groupItem.path}
                    className="d-flex align-items-center text-dark mb-2"
                    activeClassName="active"
                    style={{
                      textDecoration: "none",
                      paddingLeft: "2rem", // Indented to differentiate from parent
                      color: "#333", // Dark text color for submenu items
                    }}
                  >
                    {groupItem.icon}
                    {groupItem.label}
                  </Nav.Link>
                ))}
              </div>
            </Collapse>
          </div>
        ) : (
          <Nav.Link
            as={NavLink}
            to={item.path.replace(":scheduleId", "1")}
            key={item.path}
            className="d-flex align-items-center text-dark mb-2"
            activeClassName="active"
            style={{
              textDecoration: "none",
              padding: "0.5rem 1rem",
              color: "#333", // Consistent color for non-group items
            }}
          >
            {item.icon}
            {item.label}
          </Nav.Link>
        )
      )}
    </Nav>
  );
};

export default Menu;
