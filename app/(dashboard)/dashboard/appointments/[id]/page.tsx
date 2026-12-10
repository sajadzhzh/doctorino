
import AppointmentDetailsContainer from "@/Containers/Dashboard/User/Appointments/Appointment Details/AppointmentDetailsContainer";
import { Suspense } from "react";

interface AppointmentDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function AppointmentDetailsContent({
  params,
}: AppointmentDetailsPageProps) {
  const { id } = await params;

  return <AppointmentDetailsContainer appointmentId={id} />;
}

export default function AppointmentDetailsPage({
  params,
}: AppointmentDetailsPageProps) {
  return (
    <Suspense fallback={<div>در حال بارگذاری جزئیات نوبت...</div>}>
      <AppointmentDetailsContent params={params} />
    </Suspense>
  );
}
