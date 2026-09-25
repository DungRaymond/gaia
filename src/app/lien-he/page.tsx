import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  alternates: { canonical: "/lien-he" },
  title: "Liên hệ & Đặt lịch — Khôi Minh Eye Clinic",
  description: "Đặt lịch khám mắt hoặc liên hệ trực tiếp với Khôi Minh Eye Clinic.",
};

const MAP_URL = "https://www.google.com/maps/search/?api=1&query=14TT16+Khu+do+thi+Van+Phu+Kien+Hung+Ha+Noi";

const INFO = [
  { icon: MapPin, label: "Số 14TT16, Khu đô thị Văn Phú, Kiến Hưng, Hà Nội", href: MAP_URL },
  { icon: Phone, label: "0868880418", href: "tel:0868880418" },
  { icon: Mail, label: "khoiminhpkm@gmail.com" },
  { icon: Clock, label: "Thứ 2 – Thứ 7: 8:00 – 19:00" },
];

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-[14px] font-medium text-teal">Liên hệ</p>
      <h1 className="mt-3 max-w-xl font-display text-4xl font-semibold tracking-tight text-navy-deep">
        Đặt lịch khám chỉ mất một phút.
      </h1>

      <div className="mt-12 grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
        <div>
          <ul className="space-y-5">
            {INFO.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-start gap-3 text-[15px] text-ink/70">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-teal" strokeWidth={1.6} />
                {href ? (
                  <a href={href} className="hover:text-teal hover:underline" aria-label={label}>
                    {label}
                  </a>
                ) : label}
              </li>
            ))}
          </ul>

          <div className="mt-10 overflow-hidden rounded-2xl border border-ink/10">
            <iframe
              title="Bản đồ Khôi Minh Eye Clinic"
              src="https://www.google.com/maps?q=14TT16+Khu+do+thi+Van+Phu+Kien+Hung+Ha+Noi&output=embed"
              width="100%"
              height="260"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>
        </div>

        <BookingForm />
      </div>
    </section>
  );
}
