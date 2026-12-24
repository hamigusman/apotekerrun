import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Apotekerun — PlayOn 5K Banjarnegara 2027",
  description:
    "Pendaftaran resmi lari santai Apotekerun (PlayOn 5K) dalam rangkaian KONFERDA IAI Jawa Tengah 2027 di Banjarnegara.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${barlow.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#f6f8f7] text-[#071d16] antialiased selection:bg-lime-300 selection:text-[#071d16]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="bg-[#071d16] text-emerald-100/70 text-xs border-t border-emerald-950">
          <div className="h-1 bg-linear-to-r from-emerald-500 via-lime-400 to-emerald-600" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="font-display italic font-extrabold text-base tracking-wide text-white">
                APOTEKER<span className="text-lime-400">UN</span>
              </span>
              <span className="text-emerald-700">|</span>
              <span>PlayOn 5K • KONFERDA IAI Jawa Tengah 2027</span>
            </div>
            <p className="text-emerald-100/60">
              Alun-Alun Banjarnegara • 31 Januari 2027
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
