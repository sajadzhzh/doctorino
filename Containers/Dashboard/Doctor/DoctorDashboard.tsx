
import "./DoctorDashboard.css";
import DoctorStatsCards from "./Overview/StatsCards/DoctorStatsCards";
import TodayAppointmentsContainer from "./Overview/TodayAppointments/TodayAppointments";
import DoctorWelcome from "./Overview/Welcome/DoctorWelcome";

export default function DoctorDashboard() {
  return (
    <div className="doctor-dashboard">
      <DoctorWelcome />
      <DoctorStatsCards />
      <TodayAppointmentsContainer />
    </div>
  );
}
