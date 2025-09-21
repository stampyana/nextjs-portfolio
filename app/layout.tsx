import "./globals.css";
import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";

export const metadata: Metadata = {
  title: "TCAS69 Portfolio Demo",
  description: "แบบฟอร์ม Portfolio สำหรับสมัคร TCAS69",
};

// โหลดฟอนต์ Noto Sans Thai (ไม่ต้องติดตั้งแพ็กเกจเพิ่ม)
const notoThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={notoThai.className}>
      <body>
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
