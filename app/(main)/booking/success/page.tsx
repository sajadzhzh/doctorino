import SuccessHero from "@/Containers/Booking/Success/Hero/SuccessHero";
import "./bookingSuccess.css";
import BookingDetails from "@/Containers/Booking/Success/Details/BookingDetails";
import BookingInstructions from "@/Containers/Booking/Instructions/BookingInstructions";
import SuccessActions from "@/Containers/Booking/Success/Actions/SuccessActions";

export default function BookingSuccessPage() {
  return (
    <main className="booking-success-page">
      <div className="booking-success-container">
        <SuccessHero trackingCode="DOC-582941" />

        <BookingDetails
          booking={{
            doctorName: "دکتر علی محمدی",
            specialty: "متخصص قلب و عروق",
            date: "۲۰ آذر ۱۴۰۵",
            time: "۱۶:۳۰",
            address: "تهران، سعادت‌آباد، خیابان سرو",
            visitPrice: 350000,
          }}
        />
        <BookingInstructions />
        <SuccessActions />
      </div>
    </main>
  );
}
