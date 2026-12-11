
import "./DoctorDashboard.css";
import DoctorStatsCards from "./Overview/StatsCards/DoctorStatsCards";
import DoctorWelcome from "./Overview/Welcome/DoctorWelcome";

export default function DoctorDashboard() {
  return (
    <div className="doctor-dashboard">
      <DoctorWelcome />
      <DoctorStatsCards />
    </div>
  );
}
