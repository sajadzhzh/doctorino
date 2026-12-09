import type { Metadata } from "next";
import "./globals.css";
import Header from "@/Containers/Home/Header/Header";
import Footer from "@/Containers/Home/Footer/Footer";

export const metadata: Metadata = {
  title: "دکترینو",
  description: "جستجو پزشک و تخصص مورد نظر در کمترین زمان",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={`h-full antialiased`} data-scroll-behavior="smooth">
      <body className="min-h-full">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
