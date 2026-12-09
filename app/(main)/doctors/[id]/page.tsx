
import { Suspense } from "react";
import DoctorPageContent from "./partial";

interface DoctorPageProps {
  params: Promise<{ id: string }>;
}

async function DoctorPageData({ params }: DoctorPageProps) {
  const { id } = await params;

  return <DoctorPageContent id={id} />;
}

export default function DoctorPage({ params }: DoctorPageProps) {
  return (
    <Suspense fallback={<div>در حال بارگذاری اطلاعات پزشک...</div>}>
      <DoctorPageData params={params} />
    </Suspense>
  );
}
