
import { FiCheck } from "react-icons/fi";
import "./SuccessHero.css";

interface SuccessHeroProps {
  trackingCode: string;
}

export default function SuccessHero({
  trackingCode,
}: SuccessHeroProps) {
  return (
    <section className="success-hero">
      <div className="success-hero-icon">
        <FiCheck />
      </div>

      <span className="success-hero-label">
        رزرو نوبت
      </span>

      <h1>نوبت شما با موفقیت ثبت شد!</h1>

      <p>
        درخواست نوبت شما ثبت شده و اطلاعات مراجعه در ادامه قابل مشاهده است.
      </p>

      <div className="success-tracking">
        <span>کد پیگیری نوبت</span>

        <strong dir="ltr">{trackingCode}</strong>
      </div>
    </section>
  );
}
