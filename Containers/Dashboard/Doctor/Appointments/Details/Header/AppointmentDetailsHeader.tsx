
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import "./AppointmentDetailsHeader.css";

interface Props {
  patientName: string;
}

export default function AppointmentDetailsHeader({
  patientName,
}: Props) {
  return (
    <header className="doctor-appointment-details-header">
      <div>
        <Link href="/dashboard/doctor/appointments">
          <FiArrowRight />
          بازگشت به نوبت‌ها
        </Link>

        <h2>جزئیات نوبت</h2>
        <p>مشاهده اطلاعات نوبت و مشخصات بیمار {patientName}</p>
      </div>
    </header>
  );
}
