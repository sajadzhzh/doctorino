"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/logo.png";
import "./header.css";
import HeaderItems from "./Items";
import Button from "@/Components/Button/Button";
import Menu from "../Menu/Menu";
import { useRouter } from "next/navigation";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={isScrolled ? "scrolled" : ""}>
      <Link href={"/"}>
        <Image src={logo} width={500} height={500} alt="Doctorino" />
      </Link>

      <div className="hidden w-max lg:flex items-center gap-10">
        <Suspense fallback={<div />}>
          <HeaderItems />
        </Suspense>
      </div>

      <Button
        theme="primary"
        className="hidden lg:block h-max my-auto"
        onClick={() => router.push("/login")}
      >
        ورود / ثبت‌نام
      </Button>

      <Menu />
    </header>
  );
}
