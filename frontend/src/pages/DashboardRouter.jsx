import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "./TeacherDashboard";

function DashboardRouter() {
  const role = localStorage.getItem("role");

  return role === "teacher"
    ? <TeacherDashboard />
    : <StudentDashboard />;
}

export default DashboardRouter;