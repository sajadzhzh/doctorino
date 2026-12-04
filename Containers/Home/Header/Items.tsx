"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HeaderItems() {
  const path = usePathname();
  return (
    <>
      <Link href={"/"} className="header-item group">
        <div className={`my-auto ${path == "/" && "text-(--primary)"}`}>
          صفحه اصلی
        </div>
        {path === "/" ? (
          <div className="w-full border border-(--primary) mx-auto"></div>
        ) : (
          <div className="opacity-0 w-0 lg:group-hover:opacity-100 lg:group-hover:w-full border border-(--primary) mx-auto"></div>
        )}
      </Link>
      <Link href={"/doctors"} className="header-item group">
        <div className={`my-auto ${path == "/doctors" && "text-(--primary)"}`}>پزشکان</div>
        {path === "/doctors" ? (
          <div className="w-full border border-(--primary) mx-auto"></div>
        ) : (
          <div className="opacity-0 w-0 lg:group-hover:opacity-100 lg:group-hover:w-full border border-(--primary) mx-auto"></div>
        )}{" "}
      </Link>
      <Link href={""} className="header-item group">
        <div className="my-auto">خدمات</div>
        <div className="opacity-0 w-0 lg:group-hover:opacity-100 lg:group-hover:w-full border border-(--primary) mx-auto"></div>
      </Link>
      <Link href={""} className="header-item group">
        <div className="my-auto">درباره ما</div>
        <div className="opacity-0 w-0 lg:group-hover:opacity-100 lg:group-hover:w-full border border-(--primary) mx-auto"></div>
      </Link>
      <Link href={""} className="header-item group">
        <div className="my-auto">تماس با ما</div>
        <div className="opacity-0 w-0 lg:group-hover:opacity-100 lg:group-hover:w-full border border-(--primary) mx-auto"></div>
      </Link>
    </>
  );
}
