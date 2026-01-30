import { useNavigate } from "react-router-dom";
import { logout } from "../auth/auth";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="nav-left" onClick={() => navigate("/dashboard")}>
        📘 Tuition Manager
      </div>

      <div className="nav-right">
        <button onClick={() => navigate("/students")}>Students</button>
        <button onClick={() => navigate("/attendance")}>Attendance</button>
        <button onClick={() => navigate("/attendance-history")}>History</button>
        <button onClick={() => navigate("/fees")}>Fees</button>
        <button className="logout" onClick={logout}>
          Logout
        </button>
        <button onClick={() => navigate("/reports")}>Reports</button>
      </div>
    </nav>
  );
}

export default Navbar;
