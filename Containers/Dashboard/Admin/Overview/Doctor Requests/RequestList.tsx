
import RequestCard, { type DoctorRequest } from "./RequestCard";
import "./RequestList.css";

interface RequestListProps {
  requests: DoctorRequest[];
}

export default function RequestList({ requests }: RequestListProps) {
  if (requests.length === 0) {
    return (
      <div className="admin-request-empty">
        در حال حاضر درخواست جدیدی وجود ندارد.
      </div>
    );
  }

  return (
    <div className="admin-request-list">
      {requests.map((request) => (
        <RequestCard key={request.id} request={request} />
      ))}
    </div>
  );
}
