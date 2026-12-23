import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import "./globals.css";

import { MotionProvider } from "@/components/motion/motion-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Monitoring SP",
  description:
    "Platform presensi dan monitoring operasional SP dengan verifikasi identitas berbasis wajah. Status kehadiran mengikuti hasil pemeriksaan sistem, bukan tebakan aplikasi.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${manrope.variable} h-full scroll-smooth motion-reduce:scroll-auto`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
