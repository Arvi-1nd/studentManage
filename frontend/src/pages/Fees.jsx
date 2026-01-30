import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";

function Fees() {
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState([]);
  const [form, setForm] = useState({
    student: "",
    month: "",
    amount: "",
    is_paid: false,
  });

  const loadData = async () => {
    const studentsData = await apiRequest("/students/");
    const feesData = await apiRequest("/fees/list/");
    setStudents(studentsData);
    setFees(feesData);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await apiRequest("/fees/", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          student: Number(form.student),
          amount: Number(form.amount),
        }),
      });

      alert("Fee added successfully");
      setForm({
        student: "",
        month: "",
        amount: "",
        is_paid: false,
      });
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="container">
      <h2>Fees Management</h2>

      {/* Create Fee */}
      <div className="card">
        <h3>Add Fee</h3>
        <form onSubmit={handleSubmit}>
          <select name="student" value={form.student} onChange={handleChange} required>
            <option value="">Select Student</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.first_name} {s.last_name} (Class {s.standard})
              </option>
            ))}
          </select>

          <input
            name="month"
            placeholder="Month (e.g. Jan 2026)"
            value={form.month}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            required
          />

          <label style={{ marginTop: 10 }}>
            <input
              type="checkbox"
              name="is_paid"
              checked={form.is_paid}
              onChange={handleChange}
            />
            &nbsp; Paid
          </label>

          <button type="submit">Save Fee</button>
        </form>
      </div>

      {/* Fee List */}
      <h3 style={{ marginTop: 20 }}>Fee Records</h3>

      {fees.length === 0 ? (
        <p>No fee records</p>
      ) : (
        fees.map((f) => (
          <div key={f.id} className="card">
            <strong>Student ID: {f.student}</strong>
            <p>Month: {f.month}</p>
            <p>Amount: ₹{f.amount}</p>
            <p>
              Status:{" "}
              {f.is_paid ? (
                <span style={{ color: "green" }}>Paid</span>
              ) : (
                <span style={{ color: "red" }}>Not Paid</span>
              )}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Fees;
