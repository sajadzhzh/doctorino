import "./auth.css"
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" className={`h-full antialiased`} data-scroll-behavior="smooth">
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}
