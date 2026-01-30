import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";

function Reports() {
  const [attendance, setAttendance] = useState([]);
  const [fees, setFees] = useState([]);
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const loadReports = async () => {
    const attendanceData = await apiRequest(
      `/attendance/history/?date=${date}`
    );
    const feesData = await apiRequest("/fees/list/");

    setAttendance(attendanceData);
    setFees(feesData);
  };

  useEffect(() => {
    loadReports();
  }, [date]);

  const totalStudents = new Set(
    attendance.map((a) => a.student.id)
  ).size;

  const presentCount = attendance.filter(
    (a) => a.is_present
  ).length;

  const absentCount = attendance.filter(
    (a) => !a.is_present
  ).length;

  const totalFees = fees.reduce(
    (sum, f) => sum + Number(f.amount),
    0
  );

  const paidFees = fees
    .filter((f) => f.is_paid)
    .reduce((sum, f) => sum + Number(f.amount), 0);

  const pendingFees = totalFees - paidFees;

  return (
    <div className="container">
      <h2>Reports</h2>

      {/* Date Filter */}
      <div className="card">
        <label>Select Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      {/* Attendance Report */}
      <div className="card">
        <h3>Attendance Report</h3>
        <p>Total Students: {totalStudents}</p>
        <p style={{ color: "green" }}>
          Present: {presentCount}
        </p>
        <p style={{ color: "red" }}>
          Absent: {absentCount}
        </p>
      </div>

      {/* Fees Report */}
      <div className="card">
        <h3>Fees Report</h3>
        <p>Total Fees: ₹{totalFees}</p>
        <p style={{ color: "green" }}>
          Paid: ₹{paidFees}
        </p>
        <p style={{ color: "red" }}>
          Pending: ₹{pendingFees}
        </p>
      </div>
    </div>
  );
}

export default Reports;
