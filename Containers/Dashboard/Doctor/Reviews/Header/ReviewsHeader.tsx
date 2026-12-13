
import { FiStar } from "react-icons/fi";
import "./ReviewsHeader.css";

export default function ReviewsHeader() {
  return (
    <header className="doctor-reviews-header">
      <div>
        <h1>نظرات بیماران</h1>
        <p>
          مشاهده بازخوردها و امتیازهایی که بیماران برای شما ثبت کرده‌اند.
        </p>
      </div>

      <div className="doctor-reviews-rating">
        <FiStar />
        <strong>۴.۸</strong>
        <span>از ۵</span>
      </div>
    </header>
  );
}
