
import {
  FiUser,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiCreditCard,
} from "react-icons/fi";
import { GiStethoscope } from "react-icons/gi";

import "./BookingDetails.css";

export interface BookingDetailsData {
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  address: string;
  visitPrice: number;
}

interface BookingDetailsProps {
  booking: BookingDetailsData;
}

export default function BookingDetails({
  booking,
}: BookingDetailsProps) {
  return (
    <section className="booking-details">
      <header className="booking-details-header">
        <h2>جزئیات نوبت رزرو شده</h2>
        <span>اطلاعات مراجعه</span>
      </header>

      <div className="booking-details-grid">
        <div className="booking-detail-item">
          <FiUser />
          <div>
            <span>نام پزشک</span>
            <strong>{booking.doctorName}</strong>
          </div>
        </div>

        <div className="booking-detail-item">
          <GiStethoscope />
          <div>
            <span>تخصص</span>
            <strong>{booking.specialty}</strong>
          </div>
        </div>

        <div className="booking-detail-item">
          <FiCalendar />
          <div>
            <span>تاریخ مراجعه</span>
            <strong>{booking.date}</strong>
          </div>
        </div>

        <div className="booking-detail-item">
          <FiClock />
          <div>
            <span>ساعت مراجعه</span>
            <strong>{booking.time}</strong>
          </div>
        </div>

        <div className="booking-detail-item booking-detail-full">
          <FiMapPin />
          <div>
            <span>آدرس مطب</span>
            <strong>{booking.address}</strong>
          </div>
        </div>
      </div>

      <footer className="booking-details-footer">
        <div className="booking-details-price">
          <span>هزینه ویزیت</span>
          <strong>
            {booking.visitPrice.toLocaleString("fa-IR")} تومان
          </strong>
        </div>

        <div className="booking-details-payment">
          <FiCreditCard />
          <span>پرداخت در مطب</span>
        </div>
      </footer>
    </section>
  );
}
