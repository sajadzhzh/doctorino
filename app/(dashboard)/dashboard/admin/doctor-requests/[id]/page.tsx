
import DoctorRequestDetailsContainer from "@/Containers/Dashboard/Admin/DoctorRequests/Details/DoctorRequestDetailsContainer";
import { Suspense } from "react";


interface DoctorRequestPageProps {
  params: Promise<{ id: string }>;
}

async function DoctorRequestContent({
  params,
}: DoctorRequestPageProps) {
  const { id } = await params;

  return <DoctorRequestDetailsContainer requestId={id} />;
}

export default function DoctorRequestPage({
  params,
}: DoctorRequestPageProps) {
  return (
    <Suspense fallback={<div>در حال بارگذاری درخواست پزشک...</div>}>
      <DoctorRequestContent params={params} />
    </Suspense>
  );
}
