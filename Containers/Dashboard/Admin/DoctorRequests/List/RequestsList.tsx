
import RequestCard, {
  type DoctorRequestData,
} from "../RequestCard/RequestCard";

import "./RequestsList.css";

interface RequestsListProps {
  requests: DoctorRequestData[];
}

export default function RequestsList({ requests }: RequestsListProps) {
  if (requests.length === 0) {
    return (
      <div className="admin-doctor-requests-empty">
        <p>درخواستی با این مشخصات پیدا نشد.</p>
      </div>
    );
  }

  return (
    <section className="admin-doctor-requests-list">
      {requests.map((request) => (
        <RequestCard key={request.id} request={request} />
      ))}
    </section>
  );
}
