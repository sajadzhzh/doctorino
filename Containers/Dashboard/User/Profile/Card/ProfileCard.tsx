
import { FiUser, FiPhone, FiCalendar, FiShield } from "react-icons/fi";
import "./ProfileCard.css";

export interface ProfileCardData {
  fullName: string;
  phone: string;
  avatar: string;
  memberSince: string;
  accountStatus: "active" | "inactive";
}

interface ProfileCardProps {
  profile: ProfileCardData;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <section className="profile-card">
      <div className="profile-card-main">
        <div className="profile-avatar">
          {profile.avatar ? (
            <img src={profile.avatar} alt={profile.fullName} />
          ) : (
            <FiUser />
          )}
        </div>

        <div className="profile-card-identity">
          <h2>{profile.fullName}</h2>

          <span className="profile-card-phone">
            <FiPhone />
            {profile.phone}
          </span>

          <span className="profile-card-member">
            <FiCalendar />
            عضویت از {profile.memberSince}
          </span>
        </div>
      </div>

      <div className={`profile-account-status ${profile.accountStatus}`}>
        <FiShield />
        {profile.accountStatus === "active" ? "حساب فعال" : "حساب غیرفعال"}
      </div>
    </section>
  );
}
