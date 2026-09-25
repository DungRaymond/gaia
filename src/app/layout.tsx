import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export const metadata: Metadata = {
  title: "Phòng khám mắt Khôi Nguyên — Chăm sóc mắt tận tâm",
  description:
    "Phòng khám mắt Khôi Nguyên: khám mắt tổng quát, đo kính, điều trị các bệnh về mắt và tư vấn chăm sóc thị lực cho cả gia đình.",
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
