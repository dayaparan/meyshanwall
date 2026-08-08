import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meyshan Med — Learn deeply. Think clinically.",
  description:
    "A private medical learning operating system connecting MBBS study, active recall and USMLE preparation.",
  robots: {
    index: false,
    follow: false,
  },
  manifest: "/manifest.webmanifest",
  applicationName: "Meyshan Med",
  appleWebApp: {
    capable: true,
    title: "Meyshan Med",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#081c24",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
