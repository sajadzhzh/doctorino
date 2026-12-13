import "./Admin.css";
import AppointmentsChart from "./Overview/Chart/AppointmentsChart";
import AdminStatCards from "./Overview/StatCard/StatCard";
import AdminWelcome from "./Overview/Welcome/Welcome";

export default function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <AdminWelcome />
      <AdminStatCards />
      <AppointmentsChart />
    </div>
  );
}
