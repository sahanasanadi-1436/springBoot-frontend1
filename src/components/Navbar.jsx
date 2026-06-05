import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav style={{ padding: "15px", background: "#1976d2", color: "white" }}>
      <Link
        to="/dashboard"
        style={{ color: "white", marginRight: "20px" }}
      >
        Dashboard
      </Link>

      <Link
        to="/admin"
        style={{ color: "white", marginRight: "20px" }}
      >
        Admin
      </Link>

      <Link
        to="/manager"
        style={{ color: "white", marginRight: "20px" }}
      >
        Manager
      </Link>

      <Link
        to="/user"
        style={{ color: "white", marginRight: "20px" }}
      >
        User
      </Link>

      <button
        onClick={logout}
        style={{
          float: "right",
          padding: "5px 10px"
        }}
      >
        Logout
      </button>
    </nav>
  );
}

export default Navbar;