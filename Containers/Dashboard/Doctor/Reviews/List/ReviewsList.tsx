

import { FiMessageSquare } from "react-icons/fi";
import "./ReviewsList.css";
import ReviewCard, { ReviewData } from "@/Components/ReviewCard/ReviewCard";

interface ReviewsListProps {
  reviews: ReviewData[];
}

export default function ReviewsList({ reviews }: ReviewsListProps) {
  if (reviews.length === 0) {
    return (
      <section className="doctor-reviews-empty">
        <FiMessageSquare />
        <h3>نظری پیدا نشد</h3>
        <p>در حال حاضر نظری مطابق با فیلتر انتخاب‌شده وجود ندارد.</p>
      </section>
    );
  }

  return (
    <section className="doctor-reviews-list" aria-label="نظرات بیماران">
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </section>
  );
}
