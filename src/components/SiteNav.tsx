"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteNav.module.css";

const STAKE_URL = "https://stake.com/?offer=blakjac21&c=c52feb0e28";

const NAV_ITEMS = [
  { href: "/", label: "Home", exact: true },
  { href: "/bonus-hunts", label: "Bonus Hunts" },
  { href: "/guess-the-balance", label: "Guess Balance" },
  { href: "/giveaways", label: "Giveaways" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/rewards", label: "VIP Rewards" },
  { href: STAKE_URL, label: "Stake", external: true },
] as const;

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Main">
      <ul className={styles.list}>
        {NAV_ITEMS.map((item) => {
          const isActive =
            "exact" in item && item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          if ("external" in item && item.external) {
            return (
              <li key={item.href}>
                <a
                  className={styles.link}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-accent="gold"
                >
                  {item.label}
                </a>
              </li>
            );
          }

          return (
            <li key={item.href}>
              <Link
                className={styles.link}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                data-active={isActive || undefined}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
