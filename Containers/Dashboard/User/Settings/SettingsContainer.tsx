
import "./Settings.css";

import PasswordSettings from "./PasswordSettings/PasswordSettings";
import NotificationSettings from "./NotificationSettings/NotificationSettings";
import AccountSettings from "./AccountSettings/AccountSettings";
import SettingsHeader from "./Header/SettingsHeader";

export default function SettingsContainer() {
  return (
    <div className="settings-page">
      <SettingsHeader />

      <PasswordSettings />

      <NotificationSettings />

      <AccountSettings />
    </div>
  );
}
