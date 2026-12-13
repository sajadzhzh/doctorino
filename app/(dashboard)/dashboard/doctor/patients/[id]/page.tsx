import PatientDetailsContainer from "@/Containers/Dashboard/Doctor/Patients/Details/PatientDetailsContainer";
import { Suspense } from "react";

interface PatientDetailsPageProps {
  params: Promise<{ id: string }>;
}

async function PatientDetailsContent({ params }: PatientDetailsPageProps) {
  const { id } = await params;

  return <PatientDetailsContainer patientId={id} />;
}

export default function PatientDetailsPage({
  params,
}: PatientDetailsPageProps) {
  return (
    <Suspense fallback={<div>در حال بارگذاری پرونده بیمار...</div>}>
      <PatientDetailsContent params={params} />
    </Suspense>
  );
}
