import { useNavigate } from "react-router-dom";
import { logout } from "../auth/auth";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Dashboard</h2>
      <p>Welcome 👋</p>

      <div className="grid">
        <button onClick={() => navigate("/students")}>
          👨‍🎓 Students
        </button>

        <button onClick={() => navigate("/students/new")}>
          ➕ Add Student
        </button>

        <button onClick={() => navigate("/attendance")}>
          📋 Mark Attendance
        </button>

        <button onClick={() => navigate("/attendance-history")}>
          📊 Attendance History
        </button>
      </div>

      <button className="logout" onClick={logout}>
        🚪 Logout
      </button>
    </div>
  );
}

export default Dashboard;
