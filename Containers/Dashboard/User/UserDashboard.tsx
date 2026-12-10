import "./UserDashboard.css";
import StatsCards from "./OverView/StatCards/StatsCards";

export default function UserDashboard() {
  return (
    <div className="dashboard-overview">
      <header className="overview-welcome">
        <h2>سلام سجاد، خوش اومدی! 👋</h2>
        <p>اینجا می‌تونی وضعیت نوبت‌ها و فعالیت‌های خودت رو ببینی.</p>
      </header>

      <StatsCards />
    </div>
  );
}
