
import {
  FiStar,
  FiThumbsUp,
  FiMessageCircle,
} from "react-icons/fi";

import "./DoctorReviews.css";

export interface DoctorReview {
  id: number;
  patientName: string;
  date: string;
  rating: number;
  comment: string;
  helpfulCount: number;
}

interface DoctorReviewsProps {
  reviews: DoctorReview[];
  averageRating: number;
  totalReviews: number;
}

export default function DoctorReviews({
  reviews,
  averageRating,
  totalReviews,
}: DoctorReviewsProps) {
  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => {
    const count = reviews.filter(
      (review) => review.rating === rating
    ).length;

    return {
      rating,
      count,
      percentage:
        totalReviews > 0
          ? (count / totalReviews) * 100
          : 0,
    };
  });

  return (
    <section className="doctor-reviews-section">
      <div className="doctor-reviews-container">
        <header className="doctor-reviews-heading">
          <div>
            <span>تجربه مراجعه‌کنندگان</span>
            <h2>نظرات بیماران</h2>
            <p>
              تجربه و دیدگاه افرادی که به این پزشک مراجعه کرده‌اند.
            </p>
          </div>
        </header>

        <div className="doctor-reviews-summary">
          <div className="reviews-average">
            <strong>{averageRating.toLocaleString("fa-IR")}</strong>

            <div className="reviews-stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <FiStar
                  key={index}
                  className={
                    index < Math.round(averageRating)
                      ? "filled"
                      : ""
                  }
                />
              ))}
            </div>

            <span>
              از {totalReviews.toLocaleString("fa-IR")} نظر ثبت‌شده
            </span>
          </div>

          <div className="reviews-distribution">
            {ratingDistribution.map((item) => (
              <div className="rating-row" key={item.rating}>
                <span>{item.rating.toLocaleString("fa-IR")}</span>

                <FiStar className="rating-row-star" />

                <div className="rating-progress">
                  <span
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>

                <small>
                  {item.count.toLocaleString("fa-IR")}
                </small>
              </div>
            ))}
          </div>
        </div>

        <div className="doctor-reviews-list">
          <div className="reviews-list-heading">
            <h3>
              <FiMessageCircle />
              دیدگاه بیماران
            </h3>

            <span>
              {reviews.length.toLocaleString("fa-IR")} نظر نمایش داده شده
            </span>
          </div>

          {reviews.length > 0 ? (
            reviews.map((review) => (
              <article
                className="doctor-review-card"
                key={review.id}
              >
                <header className="doctor-review-header">
                  <div className="review-patient">
                    <span className="review-avatar">
                      {review.patientName.charAt(0)}
                    </span>

                    <div>
                      <h4>{review.patientName}</h4>
                      <time>{review.date}</time>
                    </div>
                  </div>

                  <div className="review-rating">
                    <FiStar />
                    <strong>
                      {review.rating.toLocaleString("fa-IR")}
                    </strong>
                  </div>
                </header>

                <p className="doctor-review-comment">
                  {review.comment}
                </p>

                <footer className="doctor-review-footer">
                  <span>
                    <FiThumbsUp />
                    {review.helpfulCount.toLocaleString("fa-IR")} نفر این نظر را مفید دانستند
                  </span>
                </footer>
              </article>
            ))
          ) : (
            <p className="reviews-empty">
              هنوز نظری برای این پزشک ثبت نشده است.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
