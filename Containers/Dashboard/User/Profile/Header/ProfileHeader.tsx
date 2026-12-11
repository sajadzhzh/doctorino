
import { FiUser } from "react-icons/fi";
import "./ProfileHeader.css";

export default function ProfileHeader() {
  return (
    <header className="profile-header">
      <div>
        <h1>پروفایل من</h1>
        <p>
          اطلاعات حساب کاربری و مشخصات شخصی خودت رو مشاهده کن.
        </p>
      </div>

      <span className="profile-header-icon">
        <FiUser />
      </span>
    </header>
  );
}
