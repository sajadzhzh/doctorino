
import "./AccountSettings.css";
import { FiLogOut } from "react-icons/fi";

export default function AccountSettings() {
  return (
    <section className="account-settings">
      <div className="account-settings-info">
        <span className="account-settings-icon">
          <FiLogOut />
        </span>

        <div>
          <h3>خروج از حساب کاربری</h3>
          <p>
            برای پایان دادن به نشست فعلی، از حساب کاربری خود خارج شو.
          </p>
        </div>
      </div>

      <button type="button" className="account-logout-button">
        <FiLogOut />
        خروج از حساب
      </button>
    </section>
  );
}
