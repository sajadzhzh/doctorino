
import "./RecentReviews.css";
import { FiStar } from "react-icons/fi";

export interface RecentReviewData {
  id: number;
  patientName: string;
  patientImage: string;
  rating: number;
  date: string;
  comment: string;
}

interface RecentReviewsProps {
  reviews: RecentReviewData[];
}

export default function RecentReviews({
  reviews,
}: RecentReviewsProps) {
  return (
    <section className="doctor-recent-reviews">
      <header className="recent-reviews-header">
        <div>
          <h3>آخرین نظرات بیماران</h3>
          <p>بازخوردهای اخیر مراجعه‌کنندگان</p>
        </div>
      </header>

      {reviews.length ? (
        <div className="recent-reviews-list">
          {reviews.map((review) => (
            <article className="recent-review-item" key={review.id}>
              <div className="recent-review-avatar">
                {review.patientImage ? (
                  <img src={review.patientImage} alt={review.patientName} />
                ) : (
                  review.patientName.charAt(0)
                )}
              </div>

              <div className="recent-review-content">
                <div className="recent-review-top">
                  <h4>{review.patientName}</h4>

                  <span className="recent-review-date">
                    {review.date}
                  </span>
                </div>

                <div className="recent-review-rating">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <FiStar
                      key={index}
                      className={index < review.rating ? "filled" : ""}
                    />
                  ))}
                </div>

                <p>{review.comment}</p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="recent-reviews-empty">
          هنوز نظری از طرف بیماران ثبت نشده است.
        </p>
      )}
    </section>
  );
}
