
import "./DoctorDashboard.css";
import RecentReviewsContainer from "./Overview/RecentReviews/RecentReviews";
import DoctorStatsCards from "./Overview/StatsCards/DoctorStatsCards";
import TodayAppointmentsContainer from "./Overview/TodayAppointments/TodayAppointments";
import DoctorWelcome from "./Overview/Welcome/DoctorWelcome";

export default function DoctorDashboard() {
  return (
    <div className="doctor-dashboard">
      <DoctorWelcome />
      <DoctorStatsCards />
      <TodayAppointmentsContainer />
      <RecentReviewsContainer />
    </div>
  );
}
