
"use client";

import styles from "./Header.module.css";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header({
  lang = "bg",
}: {
  lang?: "bg" | "en";
}) {
  const pathname = usePathname();

  const languagePaths: Record<string, string> = {
    "/": "/en",
    "/en": "/",
    "/pistols": "/en/pistols",
    "/en/pistols": "/pistols",
    "/calibers": "/en/calibers",
    "/en/calibers": "/calibers",
    "/about": "/en/about",
    "/en/about": "/about",
  };

  const fallbackPath = lang === "en" ? "/" : "/en";
  const languagePath = languagePaths[pathname] || fallbackPath;

  return (
    <header className={styles.header}>
      <Link href={lang === "en" ? "/en" : "/"} className={styles.logo}>
        <Image
          src="/images/GunsAtlas_logo_transparent.png"
          alt="GunsAtlas"
          width={240}
          height={74}
          priority
        />
      </Link>

      <nav
        className={`${styles.navigation} ${lang === "en" ? styles.navigationEn : ""}`}
      >
        <Link href={lang === "en" ? "/en" : "/"}>
          {lang === "en" ? "Home" : "Начало"}
        </Link>

        <Link href={lang === "en" ? "/en/calibers" : "/calibers"}>
          {lang === "en" ? "Calibers" : "Калибри"}
        </Link>

        <Link href={lang === "en" ? "/en/pistols" : "/pistols"}>
          {lang === "en" ? "Pistols" : "Пистолети"}
        </Link>

        <a href="#">
          {lang === "en" ? "Firearms Designers" : "Оръжейни конструктори"}
        </a>

        <a href="#">{lang === "en" ? "History" : "История"}</a>

        <a href="#">{lang === "en" ? "Legislation" : "Законодателство"}</a>

        <Link href={lang === "en" ? "/en/about" : "/about"}>
          {lang === "en" ? "About" : "За проекта"}
        </Link>
      </nav>

      <div className={styles.language}>
        <Link
          href={lang === "en" ? languagePath : pathname}
          className={lang === "bg" ? styles.active : ""}
        >
          БГ
        </Link>

        <span>|</span>

        <Link
          href={lang === "bg" ? languagePath : pathname}
          className={lang === "en" ? styles.active : ""}
        >
          EN
        </Link>
      </div>
    </header>
  );
}
