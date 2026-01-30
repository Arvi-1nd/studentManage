import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";

function AttendanceHistory() {
  const [records, setRecords] = useState([]);
  const [students, setStudents] = useState([]);
  const [filters, setFilters] = useState({
    date: "",
    standard: "",
    student: "",
  });

  const loadStudents = async () => {
    const data = await apiRequest("/students/");
    setStudents(data);
  };

  const loadHistory = async () => {
    const params = new URLSearchParams();

    if (filters.date) params.append("date", filters.date);
    if (filters.standard) params.append("standard", filters.standard);
    if (filters.student) params.append("student", filters.student);

    const data = await apiRequest(`/attendance/history/?${params.toString()}`);
    setRecords(data);
  };

  useEffect(() => {
    loadStudents();
    loadHistory();
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleFilter = () => {
    loadHistory();
  };

  return (
    <div className="container">
      <h2>Attendance History</h2>

      {/* Filters */}
      <div className="card">
        <input
          type="date"
          name="date"
          onChange={handleChange}
        />

        <select name="standard" onChange={handleChange}>
          <option value="">All Classes</option>
          {[...Array(12)].map((_, i) => (
            <option key={i + 1} value={i + 1}>
              Class {i + 1}
            </option>
          ))}
        </select>

        <select name="student" onChange={handleChange}>
          <option value="">All Students</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.first_name} {s.last_name}
            </option>
          ))}
        </select>

        <button onClick={handleFilter}>Apply Filters</button>
      </div>

      {/* Results */}
      {records.length === 0 ? (
        <p>No attendance records found</p>
      ) : (
        records.map((r) => (
          <div key={r.id} className="card">
            <strong>
              {r.student.first_name} {r.student.last_name}
            </strong>
            <p>Class {r.student.standard}</p>
            <p>Date: {r.date}</p>
            <p>
              Status:{" "}
              {r.is_present ? (
                <span style={{ color: "green" }}>Present</span>
              ) : (
                <span style={{ color: "red" }}>Absent</span>
              )}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default AttendanceHistory;
