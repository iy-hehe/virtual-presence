import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: {
    default: "Monitoring SPPG | Kehadiran staf dengan pencocokan wajah",
    template: "%s | Monitoring SPPG",
  },
  description:
    "Monitoring SPPG mencatat kehadiran staf dengan mencocokkan foto wajah. Kamera aktif setelah izin, foto diperiksa lebih dulu, dan sistem menetapkan status kehadiran.",
  applicationName: "Monitoring SPPG",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} h-full scroll-smooth motion-reduce:scroll-auto`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground antialiased">
        <div id="top" aria-hidden="true" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:inline-flex focus:min-h-12 focus:items-center focus:rounded-[56px] focus:bg-blue focus:px-5 focus:text-base focus:font-semibold focus:text-white"
        >
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
