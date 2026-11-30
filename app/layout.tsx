import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { AppShell } from "@/components/layout/AppShell";
import { THEME_STORAGE_KEY } from "@/store/constants";
import "../styles/global.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: { default: "Safepay Merchant Snapshot", template: "%s · Safepay Merchant Snapshot" },
  description: "Merchant health, payouts, and disputes overview for Safepay success teams",
  icons: {
    icon: "/branding/safepay-logo-mark.svg"
  }
};

/** Applies the persisted theme before first paint to avoid a light→dark flash. */
const themeBootScript = `
try {
  var saved = JSON.parse(localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}) || "{}");
  if (saved.state && saved.state.theme) document.documentElement.dataset.theme = saved.state.theme;
} catch (e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className={inter.variable}>
        <AppProviders>
          <AppShell>{children}</AppShell>
        </AppProviders>
      </body>
    </html>
  );
}
