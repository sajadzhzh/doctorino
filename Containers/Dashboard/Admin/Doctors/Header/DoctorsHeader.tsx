
import { FiUserCheck } from "react-icons/fi";
import "./DoctorsHeader.css";

interface Props {
  totalDoctors: number;
  activeDoctors: number;
  inactiveDoctors: number;
}

export default function DoctorsHeader({
  totalDoctors,
  activeDoctors,
  inactiveDoctors,
}: Props) {
  return (
    <header className="admin-doctors-header">
      <div className="admin-doctors-header-title">
        <div className="admin-doctors-header-icon">
          <FiUserCheck />
        </div>

        <div>
          <h1>مدیریت پزشکان</h1>
          <p>مشاهده و مدیریت پزشکان تأییدشده در دکتریـنو</p>
        </div>
      </div>

      <div className="admin-doctors-header-stats">
        <div>
          <span>کل پزشکان</span>
          <strong>{totalDoctors.toLocaleString("fa-IR")}</strong>
        </div>

        <div>
          <span>پزشکان فعال</span>
          <strong className="active">{activeDoctors.toLocaleString("fa-IR")}</strong>
        </div>

        <div>
          <span>پزشکان غیرفعال</span>
          <strong className="inactive">{inactiveDoctors.toLocaleString("fa-IR")}</strong>
        </div>
      </div>
    </header>
  );
}
