import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Monitoring SPPG",
    template: "%s | Monitoring SPPG",
  },
  description:
    "Platform pemantauan operasional SPPG. Modul pertama mencatat presensi staf dengan verifikasi wajah, dan status kehadiran mengikuti keputusan backend.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full scroll-smooth motion-reduce:scroll-auto">
      <body className="flex min-h-full flex-col bg-night text-white antialiased">
        <div id="top" aria-hidden="true" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:inline-flex focus:min-h-12 focus:items-center focus:rounded-md focus:bg-teal focus:px-4 focus:text-[16.5px] focus:leading-[1.6] focus:text-night"
        >
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
