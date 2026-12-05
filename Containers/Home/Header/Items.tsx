"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HeaderItems() {
  const path = usePathname();

  const items = [
    { title: "صفحه اصلی", href: "/" },
    { title: "پزشکان", href: "/doctors" },
    { title: "خدمات", href: "/services" },
    { title: "درباره ما", href: "/about" },
    { title: "تماس با ما", href: "/contact" },
  ];

  return (
    <>
      {items.map((item) => {
        const isActive =
          item.href === "/"
            ? path === "/"
            : path.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`header-item group ${isActive ? "text-(--primary)" : ""}`}
          >
            <div className="my-auto">{item.title}</div>

            <div
              className={`border border-(--primary) mx-auto transition-all ${
                isActive
                  ? "w-full opacity-100"
                  : "w-0 opacity-0 lg:group-hover:w-full lg:group-hover:opacity-100"
              }`}
            />
          </Link>
        );
      })}
    </>
  );
}