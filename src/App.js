import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminPage from "./pages/AdminPage";
import ManagerPage from "./pages/ManagerPage";
import UserPage from "./pages/UserPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page */}
        <Route path="/" element={<Login />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminPage />} />

        {/* Manager */}
        <Route path="/manager" element={<ManagerPage />} />

        {/* User */}
        <Route path="/user" element={<UserPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;