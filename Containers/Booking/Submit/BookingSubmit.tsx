
import {
  FiCreditCard,
  FiCheckCircle,
} from "react-icons/fi";

import "./BookingSubmit.css";

interface BookingSubmitProps {
  visitPrice: number;
}

export default function BookingSubmit({
  visitPrice,
}: BookingSubmitProps) {
  return (
    <section className="booking-submit">
      <header className="booking-submit-header">
        <h2>هزینه و نحوه پرداخت</h2>
        <p>اطلاعات هزینه ویزیت و شرایط پرداخت رو بررسی کن.</p>
      </header>

      <div className="booking-submit-price">
        <div>
          <span>هزینه ویزیت</span>
          <strong>
            {visitPrice.toLocaleString("fa-IR")} تومان
          </strong>
        </div>

        <div className="booking-payment-method">
          <FiCreditCard />
          <div>
            <strong>پرداخت در مطب</strong>
            <p>هزینه ویزیت هنگام مراجعه به مطب پرداخت می‌شه.</p>
          </div>
        </div>
      </div>

      <div className="booking-submit-notice">
        <FiCheckCircle />
        <p>
          با ثبت نوبت، درخواست مراجعه شما ثبت می‌شه.
          پرداخت آنلاین در این سامانه انجام نمی‌شه.
        </p>
      </div>
    </section>
  );
}
