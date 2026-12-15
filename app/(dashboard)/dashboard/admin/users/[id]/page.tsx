import UserDetailsContainer from "@/Containers/Dashboard/Admin/Users/Details/UserDetailsContainer";
import { Suspense } from "react";

interface UserDetailsPageProps {
  params: Promise<{ id: string }>;
}

async function UserDetailsContent({
  params,
}: UserDetailsPageProps) {
  const { id } = await params;

  return <UserDetailsContainer userId={Number(id)} />;
}

export default function UserDetailsPage({
  params,
}: UserDetailsPageProps) {
  return (
    <Suspense fallback={<div>در حال بارگذاری اطلاعات کاربر...</div>}>
      <UserDetailsContent params={params} />
    </Suspense>
  );
}