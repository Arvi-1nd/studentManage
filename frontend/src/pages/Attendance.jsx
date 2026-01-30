import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const today = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    apiRequest("/students/")
      .then(setStudents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const markAttendance = async (studentId, isPresent) => {
    try {
      await apiRequest("/attendance/", {
        method: "POST",
        body: JSON.stringify({
          student_id: studentId,
          date: today,
          is_present: isPresent,
        }),
      });
      alert("Attendance marked");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p className="container">Loading students...</p>;
  if (error) return <p className="container error">{error}</p>;

  return (
    <div className="container">
      <h2>Mark Attendance</h2>
      <p>Date: {today}</p>

      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        students.map((s) => (
          <div key={s.id} className="card">
            <strong>
              {s.first_name} {s.last_name}
            </strong>
            <p>Class {s.standard}</p>

            <div className="row">
              <button onClick={() => markAttendance(s.id, true)}>
                ✅ Present
              </button>
              <button
                className="danger"
                onClick={() => markAttendance(s.id, false)}
              >
                ❌ Absent
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Attendance;
