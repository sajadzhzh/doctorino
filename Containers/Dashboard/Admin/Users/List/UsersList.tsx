
import UserCard, { type UserData } from "../UserCard/UserCard";
import "./UsersList.css";

interface UsersListProps {
  users: UserData[];
}

export default function UsersList({ users }: UsersListProps) {
  if (users.length === 0) {
    return (
      <div className="admin-users-empty">
        کاربری با مشخصات موردنظر پیدا نشد.
      </div>
    );
  }

  return (
    <section className="admin-users-list">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </section>
  );
}
