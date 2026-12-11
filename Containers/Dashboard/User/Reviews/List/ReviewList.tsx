
import { FiStar, FiCalendar, FiMessageCircle } from "react-icons/fi";
import "./ReviewList.css";

export interface ReviewData {
  id: number;
  doctorName: string;
  specialty: string;
  doctorImage: string;
  rating: number;
  date: string;
  comment: string;
  status: "approved" | "pending" | "rejected";
}

interface ReviewListProps {
  reviews: ReviewData[];
}

const statusLabels = {
  approved: "تأیید شده",
  pending: "در انتظار بررسی",
  rejected: "رد شده",
};

export default function ReviewList({ reviews }: ReviewListProps) {
  if (reviews.length === 0) {
    return (
      <section className="reviews-empty">
        <FiMessageCircle />
        <h3>هنوز نظری ثبت نکردی</h3>
        <p>بعد از مراجعه به پزشک می‌تونی تجربه‌ات رو با دیگران به اشتراک بذاری.</p>
      </section>
    );
  }

  return (
    <section className="review-list" aria-label="نظرات ثبت‌شده">
      {reviews.map((review) => (
        <article className="review-card" key={review.id}>
          <header className="review-card-header">
            <div className="review-doctor">
              <img src={review.doctorImage} alt={review.doctorName} />

              <div>
                <h3>{review.doctorName}</h3>
                <span>{review.specialty}</span>
              </div>
            </div>

            <span className={`review-status ${review.status}`}>
              {statusLabels[review.status]}
            </span>
          </header>

          <div className="review-card-meta">
            <span className="review-rating" aria-label={`امتیاز ${review.rating} از ۵`}>
              <FiStar />
              {review.rating.toLocaleString("fa-IR")} از ۵
            </span>

            <span className="review-date">
              <FiCalendar />
              {review.date}
            </span>
          </div>

          <p className="review-comment">{review.comment}</p>
        </article>
      ))}
    </section>
  );
}
