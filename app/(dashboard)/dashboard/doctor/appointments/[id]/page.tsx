
import AppointmentDetailsContainer from "@/Containers/Dashboard/Doctor/Appointments/Details/AppointmentDetailsContainer";
import { Suspense } from "react";


interface PageProps {
  params: Promise<{ id: string }>;
}

async function AppointmentDetailsContent({ params }: PageProps) {
  const { id } = await params;

  return <AppointmentDetailsContainer appointmentId={id} />;
}

export default function DoctorAppointmentDetailsPage({
  params,
}: PageProps) {
  return (
    <Suspense fallback={<div>در حال بارگذاری جزئیات نوبت...</div>}>
      <AppointmentDetailsContent params={params} />
    </Suspense>
  );
}
