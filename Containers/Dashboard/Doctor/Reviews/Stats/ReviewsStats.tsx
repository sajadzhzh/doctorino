
import { FiStar, FiMessageSquare, FiThumbsUp } from "react-icons/fi";
import "./ReviewsStats.css";

export interface RatingDistribution {
  stars: number;
  count: number;
}

interface ReviewsStatsProps {
  totalReviews: number;
  averageRating: number;
  positiveReviews: number;
  distribution: RatingDistribution[];
}

export default function ReviewsStats({
  totalReviews,
  averageRating,
  positiveReviews,
  distribution,
}: ReviewsStatsProps) {
  const maxCount = Math.max(...distribution.map((item) => item.count), 1);

  return (
    <section className="reviews-stats">
      <div className="reviews-stat-cards">
        <article className="reviews-stat-card">
          <span className="reviews-stat-icon blue">
            <FiMessageSquare />
          </span>
          <div>
            <span>تعداد نظرات</span>
            <strong>{totalReviews}</strong>
          </div>
        </article>

        <article className="reviews-stat-card">
          <span className="reviews-stat-icon orange">
            <FiStar />
          </span>
          <div>
            <span>میانگین امتیاز</span>
            <strong>{averageRating.toFixed(1)} از ۵</strong>
          </div>
        </article>

        <article className="reviews-stat-card">
          <span className="reviews-stat-icon green">
            <FiThumbsUp />
          </span>
          <div>
            <span>رضایت بالا</span>
            <strong>{positiveReviews}%</strong>
          </div>
        </article>
      </div>

      <div className="reviews-distribution">
        <h3>توزیع امتیازها</h3>

        <div className="reviews-distribution-list">
          {distribution.map((item) => (
            <div className="reviews-distribution-item" key={item.stars}>
              <span className="reviews-distribution-stars">
                {item.stars}
                <FiStar />
              </span>

              <div className="reviews-distribution-track">
                <span
                  className="reviews-distribution-fill"
                  style={{
                    width: `${(item.count / maxCount) * 100}%`,
                  }}
                />
              </div>

              <span className="reviews-distribution-count">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
