import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api/client";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const loadStudents = async () => {
    try {
      const data = await apiRequest("/students/");
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    try {
      await apiRequest(`/students/${id}/`, { method: "DELETE" });
      setStudents(students.filter((s) => s.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p className="container">Loading students...</p>;
  if (error) return <p className="container error">{error}</p>;

  return (
    <div className="container">
      <h2>Students</h2>

      <button onClick={() => navigate("/students/new")}>
        ➕ Add Student
      </button>

      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        students.map((s) => (
          <div key={s.id} className="card">
            <strong>
              {s.first_name} {s.last_name}
            </strong>
            <p>Class {s.standard} ({s.board})</p>
            <p>Parent: {s.parent_name}</p>
            <p>Contact: {s.parent_contact}</p>

            <button
              className="danger"
              onClick={() => deleteStudent(s.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Students;
