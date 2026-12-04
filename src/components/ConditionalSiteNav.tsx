"use client";

import { usePathname } from "next/navigation";
import { SiteNav } from "./SiteNav";
import styles from "./ConditionalSiteNav.module.css";

const HIDDEN_PREFIXES = ["/bonus-hunts/overlay"];
const HIDDEN_EXACT = ["/"];

export function ConditionalSiteNav() {
  const pathname = usePathname();
  const hidden =
    HIDDEN_EXACT.includes(pathname) ||
    HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  if (hidden) return null;

  return (
    <div className={styles.wrap}>
      <SiteNav />
    </div>
  );
}
