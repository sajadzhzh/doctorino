import RecentReviews, {
  RecentReviewData,
} from "@/Components/RecentReviews/RecentReviews";

const sampleReviews: RecentReviewData[] = [
  {
    id: 1,
    patientName: "علی محمدی",
    patientImage: "",
    rating: 5,
    date: "۲۲ آذر ۱۴۰۵",
    comment: "برخورد بسیار خوبی داشتن و با دقت به توضیحاتم گوش دادن.",
  },
  {
    id: 2,
    patientName: "سارا احمدی",
    patientImage: "",
    rating: 4,
    date: "۲۰ آذر ۱۴۰۵",
    comment: "ویزیت خوبی بود و توضیحات پزشک کامل و قابل فهم بود.",
  },
  {
    id: 3,
    patientName: "محمد رضایی",
    patientImage: "",
    rating: 5,
    date: "۱۸ آذر ۱۴۰۵",
    comment: "بسیار حرفه‌ای و خوش‌برخورد، از مراجعه به ایشان راضی هستم.",
  },
];

export default function RecentReviewsContainer() {
  return <RecentReviews reviews={sampleReviews} />;
}
