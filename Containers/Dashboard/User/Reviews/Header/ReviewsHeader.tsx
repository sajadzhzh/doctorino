
import "./ReviewsHeader.css";

interface ReviewsHeaderProps {
  totalCount: number;
}

export default function ReviewsHeader({
  totalCount,
}: ReviewsHeaderProps) {
  return (
    <header className="reviews-header">
      <div>
        <h1>نظرات من</h1>
        <p>
          نظراتی که درباره تجربه مراجعه به پزشکان ثبت کردی، اینجا قابل مشاهده هستند.
        </p>
      </div>

      <span className="reviews-header-count">
        {totalCount.toLocaleString("fa-IR")} نظر ثبت‌شده
      </span>
    </header>
  );
}
