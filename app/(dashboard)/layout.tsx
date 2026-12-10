import DashboardLayout from "@/Containers/Dashboard/MainLayout/Layout/Layout";
import "./dashboard.css"

export default function UserDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full">
        <DashboardLayout>{children}</DashboardLayout>
      </body>
    </html>
  );
}
