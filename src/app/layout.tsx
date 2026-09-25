import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type RootLayoutProps = Readonly<{ children: ReactNode }>;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Khôi Minh Eye Clinic — Chăm sóc mắt tận tâm",
    template: "%s | Khôi Minh Eye Clinic",
  },
  description:
    "Khôi Minh Eye Clinic: khám mắt tổng quát, đo kính, điều trị bệnh về mắt và tư vấn chăm sóc thị lực cho cả gia đình.",
  keywords: ["phòng khám mắt Hà Nội", "khám mắt", "đo kính", "Khôi Minh Eye Clinic"],
  robots: { index: true, follow: true },
  ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    ...(siteUrl ? { url: siteUrl } : {}),
    type: "website",
    locale: "vi_VN",
    siteName: "Khôi Minh Eye Clinic",
    title: "Khôi Minh Eye Clinic — Chăm sóc mắt tận tâm",
    description: "Khám mắt, đo kính và chăm sóc thị lực tận tâm tại Hà Nội.",
  },
  twitter: {
    card: "summary",
    title: "Khôi Minh Eye Clinic — Chăm sóc mắt tận tâm",
    description: "Khám mắt, đo kính và chăm sóc thị lực tận tâm tại Hà Nội.",
  },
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
