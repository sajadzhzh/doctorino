import NextAppointment, { NextAppointmentData } from "@/Components/NextAppointment/NextAppointment";

const nextAppointment: NextAppointmentData = {
  doctorName: "دکتر علی محمدی",
  specialty: "متخصص قلب و عروق",
  image: "/DocSample-1.jpg",
  date: "۲۰ آذر ۱۴۰۵",
  time: "۱۶:۳۰",
  address: "تهران، سعادت‌آباد، خیابان سرو",
  status: "confirmed",
  detailsHref: "/dashboard/appointments",
};

export default function NextAppointmentContainer() {
  return <NextAppointment appointment={nextAppointment} />;
}
