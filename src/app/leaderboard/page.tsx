import type { Metadata } from "next";
import Link from "next/link";
import { AccountHeader } from "@/components/AccountHeader";
import { BrandLogo } from "@/components/BrandLogo";
import { WageredLeaderboard } from "@/components/WageredLeaderboard";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Leaderboard | Blakjac21",
  description:
    "Top wagered players and community rankings from Blakjac21 streams on Kick.",
};

export default function LeaderboardPage() {
  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <div className={styles.topBrand}>
          <BrandLogo size="sm" />
          <Link className={styles.backLink} href="/">
            ← Back home
          </Link>
        </div>
        <AccountHeader />
      </header>

      <main className={styles.main}>
        <p className={styles.eyebrow}>Community</p>
        <h1 className={styles.title}>Leaderboard</h1>
        <p className={styles.lead}>
          Top wagered players under the Blakjac21 code for the current month.
          Monthly prizes run from $3,500 for 1st down to $25 for 10th.
          Rankings pull live from the affiliate sheet and refresh automatically
          as it updates.
        </p>

        <section className={styles.section} aria-labelledby="wagered-board">
          <h2 id="wagered-board" className={styles.sectionTitle}>
            Top wagered — current month
          </h2>
          <div className={styles.card}>
            <WageredLeaderboard />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerBrandRow}>
          <BrandLogo href={null} size="sm" />
          <p className={styles.footerBrand}>Blakjac21</p>
        </div>
        <p className={styles.disclaimer}>
          For entertainment only. Gambling involves risk. Please play
          responsibly — 18+ / 21+ where required.
        </p>
      </footer>
    </div>
  );
}
