import DoctorAbout, {
  DoctorAboutData,
} from "@/Containers/Doctors/Profile/About/DoctorAbout";
import AppointmentBooking from "@/Containers/Doctors/Profile/Booking/AppointmentBooking";
import ClinicInfo, {
  ClinicData,
} from "@/Containers/Doctors/Profile/Clinic Info/ClinicInfo";
import DoctorFAQ, {
  DoctorFAQItem,
} from "@/Containers/Doctors/Profile/FAQ/DoctorFAQ";
import ProfileHero, {
  DoctorProfileData,
} from "@/Containers/Doctors/Profile/Hero/ProfileHero";
import DoctorReviews, {
  DoctorReview,
} from "@/Containers/Doctors/Profile/Reviews/DoctorReviews";
import DoctorServices, {
  DoctorService,
  serviceIcons,
} from "@/Containers/Doctors/Profile/Services/DoctorServices";

export default function DoctorPageContent({ id }: { id: string }) {
  const doctor: DoctorProfileData = {
    id: Number(id),
    name: "دکتر علی محمدی",
    specialty: "متخصص قلب و عروق",
    image: "/DocSample-1.jpg",
    rating: 4.9,
    reviewsCount: 128,
    address: "تهران، سعادت‌آباد",
    experience: 12,
    available: true,
  };

  const clinic: ClinicData = {
    name: "مطب دکتر علی محمدی",
    address: "تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲",
    phone: "02122334455",
    workingDays: "شنبه تا چهارشنبه",
    workingHours: "۱۶:۰۰ تا ۲۰:۰۰",
    visitPrice: 350000,
    mapUrl: "https://maps.google.com",
  };

  const about: DoctorAboutData = {
    description:
      "دکتر علی محمدی متخصص قلب و عروق با بیش از ۱۲ سال سابقه فعالیت در زمینه تشخیص و درمان بیماری‌های قلبی است. ایشان با بهره‌گیری از روش‌های نوین تشخیصی و درمانی، خدمات تخصصی به بیماران ارائه می‌دهند.",

    education: [
      "دکترای حرفه‌ای پزشکی از دانشگاه علوم پزشکی تهران",
      "تخصص بیماری‌های قلب و عروق",
      "دوره تکمیلی اکوکاردیوگرافی",
    ],

    experiences: [
      "۱۲ سال سابقه فعالیت تخصصی",
      "متخصص قلب و عروق بیمارستان قلب تهران",
      "عضو انجمن متخصصین قلب ایران",
    ],

    certificates: [
      "گواهینامه اکوکاردیوگرافی",
      "گواهینامه دوره مراقبت‌های قلبی",
    ],
  };

  const services: DoctorService[] = [
    {
      id: 1,
      title: "نوار قلب (ECG)",
      description: "بررسی فعالیت الکتریکی قلب و تشخیص اختلالات ریتم.",
      icon: serviceIcons.heart,
    },
    {
      id: 2,
      title: "اکوکاردیوگرافی",
      description: "بررسی ساختار و عملکرد قلب با استفاده از امواج صوتی.",
      icon: serviceIcons.monitor,
    },
    {
      id: 3,
      title: "تست ورزش",
      description: "ارزیابی عملکرد قلب هنگام فعالیت بدنی.",
      icon: serviceIcons.activity,
    },
    {
      id: 4,
      title: "بررسی فشار خون",
      description: "اندازه‌گیری و ارزیابی وضعیت فشار خون بیمار.",
      icon: serviceIcons.clipboard,
    },
    {
      id: 5,
      title: "ارزیابی بیماری‌های قلبی",
      description: "بررسی و پیگیری مشکلات و بیماری‌های قلب و عروق.",
      icon: serviceIcons.shield,
    },
    {
      id: 6,
      title: "مشاوره پیشگیری",
      description: "ارائه راهکارهای تخصصی برای حفظ سلامت قلب.",
      icon: serviceIcons.plus,
    },
  ];

  const reviews: DoctorReview[] = [
    {
      id: 1,
      patientName: "علی رضایی",
      date: "۱۴۰۵/۰۸/۱۵",
      rating: 5,
      comment:
        "برخورد بسیار خوبی داشتند و تمام مراحل درمان را با حوصله توضیح دادند. از مراجعه به ایشان رضایت کامل دارم.",
      helpfulCount: 12,
    },
    {
      id: 2,
      patientName: "مریم احمدی",
      date: "۱۴۰۵/۰۸/۱۰",
      rating: 4,
      comment:
        "پزشک باتجربه و خوش‌برخوردی هستند. زمان انتظار در مطب کمی طولانی بود اما کیفیت ویزیت رضایت‌بخش بود.",
      helpfulCount: 8,
    },
    {
      id: 3,
      patientName: "محمد کریمی",
      date: "۱۴۰۵/۰۷/۲۸",
      rating: 5,
      comment: "تشخیص دقیق و توضیحات کاملی ارائه کردند. پیشنهاد می‌کنم.",
      helpfulCount: 5,
    },
  ];

  const faqs: DoctorFAQItem[] = [
    {
      id: 1,
      question: "چطور می‌تونم از این پزشک نوبت بگیرم؟",
      answer:
        "از طریق دکمه دریافت نوبت، تاریخ و ساعت موردنظرت رو انتخاب کن و مراحل رزرو رو تکمیل کن.",
    },
    {
      id: 2,
      question: "آیا امکان لغو یا تغییر زمان نوبت وجود داره؟",
      answer:
        "بله، طبق قوانین نوبت‌دهی و شرایط مطب می‌تونی درخواست لغو یا تغییر زمان نوبت ثبت کنی.",
    },
    {
      id: 3,
      question: "برای مراجعه به مطب چه مدارکی لازمه؟",
      answer:
        "در صورت داشتن سوابق پزشکی، آزمایش‌ها یا مدارک مرتبط، بهتره اون‌ها رو همراه داشته باشی.",
    },
    {
      id: 4,
      question: "هزینه ویزیت چقدره؟",
      answer: "هزینه ویزیت در بخش اطلاعات مطب و پروفایل پزشک نمایش داده شده.",
    },
    {
      id: 5,
      question: "آیا امکان مشاوره آنلاین وجود داره؟",
      answer:
        "نوع خدمات قابل ارائه توسط پزشک در بخش خدمات پزشکی پروفایل مشخص شده.",
    },
  ];

  return (
    <div>
      <ProfileHero doctor={doctor} />
      <ClinicInfo clinic={clinic} />
      <DoctorAbout about={about} />
      <DoctorServices services={services} />
      <DoctorReviews averageRating={4.5} reviews={reviews} totalReviews={128} />
      <DoctorFAQ faqs={faqs} />
      <AppointmentBooking doctorName="دکتر علی محمدی" visitPrice={350000} />
    </div>
  );
}
