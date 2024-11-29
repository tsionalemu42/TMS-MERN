import React from "react";
import { NavLink } from "react-router-dom";
const Menu = () => {
  const menuItems = [
    { path: "/", label: "Dashboard" },
    { path: "/modules", label: "Modules" },
    { path: "/organizations", label: "Organizations" },
    { path: "/trainees", label: "Trainees" },
    { path: "/roles", label: "Roles" },
    { path: "/trainers", label: "Trainers" },
    { path: "/trainingCenters", label: "Training Centers" },
    { path: "/requests", label: "Requests" },
    { path: "/schedules", label: "Schedules" },
    { path: "/enrollments/:scheduleId", label: "Enrollments" },
  ];

  return (
    <aside style={styles.sidebar}>
      <ul style={styles.ul}>
        {menuItems.map((item) => (
          <li key={item.path} style={styles.li}>
            <NavLink
              to={item.path.replace()} // Replace dynamic params for navigation
              style={styles.link}
              activeStyle={styles.activeLink}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: "200px",
    height: "100vh",
    backgroundColor: "#333",
    color: "#fff",
    position: "fixed",
    top: "0",
    left: "0",
    padding: "1rem",
    boxShadow: "2px 0 5px rgba(0, 0, 0, 0.1)",
  },
  ul: {
    listStyleType: "none",
    padding: 0,
  },
  li: {
    margin: "1rem 0",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    padding: "0.5rem",
    display: "block",
  },
  activeLink: {
    fontWeight: "bold",
    backgroundColor: "#444",
  },
};

export default Menu;
