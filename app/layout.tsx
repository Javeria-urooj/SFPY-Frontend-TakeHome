import type { Metadata } from "next";
import "../styles/global.css";

export const metadata: Metadata = {
  title: "Safepay Merchant Snapshot",
  description: "Take-home assignment for Safepay frontend candidates"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
