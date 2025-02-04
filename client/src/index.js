
import React from "react";
import ReactDOM from "react-dom/client";
//import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.esm.min";
import App from "./App";
import { AuthProvider } from "./context/AuthContext"; // ✅ Import AuthProvider


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
  <AuthProvider> {/* ✅ Wrap App with AuthProvider */}
    <App />
    </AuthProvider>
  </React.StrictMode>
);
