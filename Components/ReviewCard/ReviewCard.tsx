
import { FiStar, FiUser } from "react-icons/fi";
import "./ReviewCard.css";

export interface ReviewData {
  id: number;
  patientName: string;
  rating: number;
  date: string;
  comment: string;
}

interface ReviewCardProps {
  review: ReviewData;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="doctor-review-card">
      <div className="doctor-review-card-header">
        <div className="doctor-review-patient">
          <span className="doctor-review-avatar">
            <FiUser />
          </span>

          <div>
            <h3>{review.patientName}</h3>
            <span>{review.date}</span>
          </div>
        </div>

        <div className="doctor-review-rating">
          <FiStar />
          <strong>{review.rating.toFixed(1)}</strong>
        </div>
      </div>

      <p className="doctor-review-comment">{review.comment}</p>
    </article>
  );
}
