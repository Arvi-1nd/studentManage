import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import CreateStudent from "./pages/CreateStudent";
import Attendance from "./pages/Attendance";
import AttendanceHistory from "./pages/AttendanceHistory";
import RequireAuth from "./auth/RequireAuth";
import ProtectedLayout from "./components/ProtectedLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <ProtectedLayout>
                <Dashboard />
              </ProtectedLayout>
            </RequireAuth>
          }
        />

        <Route
          path="/students"
          element={
            <RequireAuth>
              <ProtectedLayout>
                <Students />
              </ProtectedLayout>
            </RequireAuth>
          }
        />

        <Route
          path="/students/new"
          element={
            <RequireAuth>
              <ProtectedLayout>
                <CreateStudent />
              </ProtectedLayout>
            </RequireAuth>
          }
        />

        <Route
          path="/attendance"
          element={
            <RequireAuth>
              <ProtectedLayout>
                <Attendance />
              </ProtectedLayout>
            </RequireAuth>
          }
        />

        <Route
          path="/attendance-history"
          element={
            <RequireAuth>
              <ProtectedLayout>
                <AttendanceHistory />
              </ProtectedLayout>
            </RequireAuth>
          }
        />

        <Route
          path="/reports"
          element={
            <RequireAuth>
              <ProtectedLayout>
                <Reports />
              </ProtectedLayout>
            </RequireAuth>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
