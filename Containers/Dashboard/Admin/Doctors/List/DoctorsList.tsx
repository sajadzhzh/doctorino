
import DoctorCard, { type DoctorData } from "../DoctorCard/DoctorCard";
import "./DoctorsList.css";

interface Props {
  doctors: DoctorData[];
}

export default function DoctorsList({ doctors }: Props) {
  if (doctors.length === 0) {
    return (
      <div className="admin-doctors-empty">
        <p>پزشکی با مشخصات موردنظر پیدا نشد.</p>
      </div>
    );
  }

  return (
    <section className="admin-doctors-list">
      {doctors.map((doctor) => (
        <DoctorCard key={doctor.id} doctor={doctor} />
      ))}
    </section>
  );
}
