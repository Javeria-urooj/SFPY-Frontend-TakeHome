"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMerchantMap } from "@/hooks/queries";
import { useHydrated } from "@/hooks/useHydrated";
import { useAppStore } from "@/store/useAppStore";
import { Avatar } from "@/components/ui/Avatar";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Toaster } from "@/components/ui/Toaster";
import { TopLoader } from "./TopLoader";
import styles from "./AppShell.module.css";

const NAV_LINKS: Array<{ href: string; label: string; icon: IconName }> = [
  { href: "/", label: "Dashboard", icon: "dashboard" },
  { href: "/disputes", label: "Disputes", icon: "shield" }
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const storedTheme = useAppStore((state) => state.theme);
  // Persisted values only exist on the client; render defaults until mounted.
  const theme = hydrated ? storedTheme : "light";
  const setTheme = useAppStore((state) => state.setTheme);
  const lastViewedMerchantId = useAppStore((state) => state.lastViewedMerchantId);
  const { map: merchants } = useMerchantMap();
  const recent = hydrated && lastViewedMerchantId ? merchants.get(lastViewedMerchantId) : undefined;

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <Link href="/" className={styles.brand} aria-label="Safepay Merchant Snapshot home">
          <Image
            src="/branding/safepay-logo-mark.svg"
            alt=""
            width={32}
            height={32}
            priority
            className={styles.brandMark}
          />
          <span className={styles.brandText}>
            <span className={styles.brandName}>Safepay</span>
            <span className={styles.brandProduct}>Merchant Snapshot</span>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <span className={styles.navHeading}>Workspace</span>
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(styles.navLink, active && styles.navLinkActive)}
                aria-current={active ? "page" : undefined}
              >
                <Icon name={link.icon} size={17} />
                <span>{link.label}</span>
              </Link>
            );
          })}

          {recent ? (
            <>
              <span className={styles.navHeading}>Recently viewed</span>
              <Link
                href={`/merchants/${recent.id}`}
                className={clsx(
                  styles.navLink,
                  styles.recentLink,
                  pathname === `/merchants/${recent.id}` && styles.navLinkActive
                )}
              >
                <Avatar name={recent.name} seed={recent.id} size={20} />
                <span className={styles.truncate}>{recent.name}</span>
              </Link>
            </>
          ) : null}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.themeSwitch} role="group" aria-label="Colour theme">
            {(["light", "dark"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                className={styles.themeOption}
                aria-pressed={theme === mode}
                aria-label={`${mode === "light" ? "Light" : "Dark"} theme`}
                onClick={() => setTheme(mode)}
              >
                <Icon name={mode === "light" ? "sun" : "moon"} size={15} />
                <span className={styles.themeOptionText}>{mode === "light" ? "Light" : "Dark"}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <main className={styles.main}>
        <TopLoader />
        <div className={styles.content}>{children}</div>
      </main>
      <Toaster />
    </div>
  );
}
