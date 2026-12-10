import "./UserDashboard.css";
import StatsCards from "./OverView/StatCards/StatsCards";
import NextAppointmentContainer from "./OverView/NextAppointment/NextAppointmentContainer";
import RecentAppointmentsContainer from "./OverView/RecentAppointments/RecentAppointmentsContainer";

export default function UserDashboard() {
  return (
    <div className="dashboard-overview">
      <header className="overview-welcome">
        <h2>سلام سجاد، خوش اومدی! 👋</h2>
        <p>اینجا می‌تونی وضعیت نوبت‌ها و فعالیت‌های خودت رو ببینی.</p>
      </header>

      <StatsCards />
      <NextAppointmentContainer />
      <RecentAppointmentsContainer />
    </div>
  );
}
