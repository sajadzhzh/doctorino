
"use client";

import { useMemo } from "react";


import "./Reviews.css";
import ReviewList, { ReviewData } from "./List/ReviewList";
import ReviewStats, { ReviewStatsData } from "./Stats/ReviewStats";
import ReviewsHeader from "./Header/ReviewsHeader";

const reviewsData: ReviewData[] = [
  {
    id: 1,
    doctorName: "دکتر علی رضایی",
    specialty: "متخصص قلب و عروق",
    doctorImage: "/doctor.png",
    rating: 5,
    date: "۱۴۰۵/۰۸/۱۲",
    comment:
      "برخورد بسیار خوبی داشتند و با دقت به تمام سؤالاتم پاسخ دادند. از روند ویزیت کاملاً راضی بودم.",
    status: "approved",
  },
  {
    id: 2,
    doctorName: "دکتر سارا محمدی",
    specialty: "متخصص پوست و مو",
    doctorImage: "/DocSample-2.jpg",
    rating: 4,
    date: "۱۴۰۵/۰۷/۲۵",
    comment:
      "تجربه خوبی بود. پزشک با حوصله توضیحات لازم رو ارائه دادند.",
    status: "pending",
  },
  {
    id: 3,
    doctorName: "دکتر محمد کریمی",
    specialty: "متخصص داخلی",
    doctorImage: "/DocSample-1.jpg",
    rating: 5,
    date: "۱۴۰۵/۰۶/۱۸",
    comment:
      "بسیار حرفه‌ای و خوش‌برخورد بودند. زمان کافی برای بررسی مشکل اختصاص دادند.",
    status: "approved",
  },
];

export default function ReviewsContainer() {
  const stats = useMemo<ReviewStatsData>(() => {
    const totalReviews = reviewsData.length;

    const averageRating =
      totalReviews > 0
        ? reviewsData.reduce((sum, review) => sum + review.rating, 0) /
          totalReviews
        : 0;

    const approvedReviews = reviewsData.filter(
      (review) => review.status === "approved"
    ).length;

    return {
      totalReviews,
      averageRating: Number(averageRating.toFixed(1)),
      approvedReviews,
    };
  }, []);

  return (
    <div className="reviews-page">
      <ReviewsHeader totalCount={reviewsData.length} />

      <ReviewStats stats={stats} />

      <ReviewList reviews={reviewsData} />
    </div>
  );
}
