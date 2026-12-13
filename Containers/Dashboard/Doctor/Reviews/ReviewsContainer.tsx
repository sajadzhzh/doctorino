"use client";

import { useMemo, useState } from "react";


import "./Reviews.css";
import { ReviewData } from "@/Components/ReviewCard/ReviewCard";
import ReviewsFilters, { ReviewFilter } from "./Filters/ReviewsFilters";
import ReviewsHeader from "./Header/ReviewsHeader";
import ReviewsStats from "./Stats/ReviewsStats";
import ReviewsList from "./List/ReviewsList";

const sampleReviews: ReviewData[] = [
  {
    id: 1,
    patientName: "علی رضایی",
    rating: 5,
    date: "۱۴۰۵/۰۹/۱۸",
    comment: "برخورد بسیار خوب و حرفه‌ای داشتند. با حوصله به تمام سؤالاتم پاسخ دادند.",
  },
  {
    id: 2,
    patientName: "محمد احمدی",
    rating: 5,
    date: "۱۴۰۵/۰۹/۱۵",
    comment: "یکی از بهترین تجربه‌های پزشکی من بود. بسیار دقیق و خوش‌برخورد.",
  },
  {
    id: 3,
    patientName: "سارا محمدی",
    rating: 5,
    date: "۱۴۰۵/۰۹/۱۲",
    comment: "محیط مطب بسیار مرتب بود و از کیفیت ویزیت رضایت کامل داشتم.",
  },
  {
    id: 4,
    patientName: "نگار کریمی",
    rating: 5,
    date: "۱۴۰۵/۰۹/۱۰",
    comment: "پزشک بسیار باتجربه‌ای هستند و همه چیز را به‌خوبی توضیح دادند.",
  },
  {
    id: 5,
    patientName: "رضا حسینی",
    rating: 4,
    date: "۱۴۰۵/۰۹/۰۷",
    comment: "ویزیت خوبی داشتم. زمان انتظار کمی بیشتر از چیزی بود که انتظار داشتم.",
  },
];

export default function ReviewsContainer() {
  const [activeFilter, setActiveFilter] = useState<ReviewFilter>("all");

  const statistics = useMemo(() => {
    const total = sampleReviews.length;

    const averageRating =
      total > 0
        ? sampleReviews.reduce((sum, review) => sum + review.rating, 0) /
          total
        : 0;

    const positiveCount = sampleReviews.filter(
      (review) => review.rating >= 4
    ).length;

    const distribution = [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      count: sampleReviews.filter((review) => review.rating === stars).length,
    }));

    return {
      totalReviews: total,
      averageRating,
      positiveReviews:
        total > 0 ? Math.round((positiveCount / total) * 100) : 0,
      distribution,
    };
  }, []);

  const filteredReviews = useMemo(() => {
    if (activeFilter === "all") return sampleReviews;

    return sampleReviews.filter(
      (review) => review.rating === activeFilter
    );
  }, [activeFilter]);

  return (
    <section className="doctor-reviews-page">
      <ReviewsHeader />

      <ReviewsStats
        totalReviews={statistics.totalReviews}
        averageRating={statistics.averageRating}
        positiveReviews={statistics.positiveReviews}
        distribution={statistics.distribution}
      />

      <ReviewsFilters
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      <ReviewsList reviews={filteredReviews} />
    </section>
  );
}