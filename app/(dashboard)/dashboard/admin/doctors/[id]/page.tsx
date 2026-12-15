
import DoctorDetailsContainer from "@/Containers/Dashboard/Admin/Doctors/Detials/DoctorDetailsContainer";
import { Suspense } from "react";

interface DoctorDetailsPageProps {
  params: Promise<{ id: string }>;
}

async function DoctorDetailsContent({
  params,
}: DoctorDetailsPageProps) {
  const { id } = await params;

  return <DoctorDetailsContainer doctorId={Number(id)} />;
}

export default function DoctorDetailsPage({
  params,
}: DoctorDetailsPageProps) {
  return (
    <Suspense fallback={<div>در حال بارگذاری اطلاعات پزشک...</div>}>
      <DoctorDetailsContent params={params} />
    </Suspense>
  );
}
