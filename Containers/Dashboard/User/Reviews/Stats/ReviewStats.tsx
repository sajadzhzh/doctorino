
import { FiMessageSquare, FiStar, FiCheckCircle } from "react-icons/fi";
import "./ReviewStats.css";

export interface ReviewStatsData {
  totalReviews: number;
  averageRating: number;
  approvedReviews: number;
}

interface ReviewStatsProps {
  stats: ReviewStatsData;
}

export default function ReviewStats({ stats }: ReviewStatsProps) {
  return (
    <section className="review-stats">
      <article className="review-stat-card">
        <span className="review-stat-icon blue">
          <FiMessageSquare />
        </span>
        <div>
          <p>تعداد نظرات</p>
          <strong>{stats.totalReviews.toLocaleString("fa-IR")}</strong>
        </div>
      </article>

      <article className="review-stat-card">
        <span className="review-stat-icon orange">
          <FiStar />
        </span>
        <div>
          <p>میانگین امتیازها</p>
          <strong>
            {stats.averageRating.toLocaleString("fa-IR")}
            <small> از ۵</small>
          </strong>
        </div>
      </article>

      <article className="review-stat-card">
        <span className="review-stat-icon green">
          <FiCheckCircle />
        </span>
        <div>
          <p>نظرات تأییدشده</p>
          <strong>{stats.approvedReviews.toLocaleString("fa-IR")}</strong>
        </div>
      </article>
    </section>
  );
}
