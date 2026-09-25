import Link from "next/link";
import type { Metadata } from "next";
import { Eye, Glasses, ScanEye, Stethoscope, Baby, Sun } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/dich-vu" },
  title: "Dịch vụ — Khôi Minh Eye Clinic",
  description: "Các dịch vụ khám và điều trị mắt tại Khôi Minh Eye Clinic.",
};

const SERVICES = [
  {
    icon: Eye,
    title: "Khám mắt tổng quát",
    price: "250.000đ",
    desc: "Kiểm tra thị lực, nhãn áp, đáy mắt và tiền phòng. Phù hợp khám định kỳ 6–12 tháng/lần.",
    items: ["Đo thị lực", "Đo nhãn áp", "Soi đáy mắt", "Tư vấn kết quả"],
  },
  {
    icon: Glasses,
    title: "Đo kính & khúc xạ",
    price: "150.000đ",
    desc: "Đo độ khúc xạ chính xác, thử kính thực tế và tư vấn loại tròng phù hợp công việc.",
    items: ["Đo khúc xạ tự động", "Thử kính trực tiếp", "Tư vấn tròng kính", "Đo khoảng cách đồng tử"],
  },
  {
    icon: ScanEye,
    title: "Kiểm soát cận thị học đường",
    price: "350.000đ",
    desc: "Theo dõi tốc độ tăng độ ở trẻ em, tư vấn phương pháp kiểm soát phù hợp độ tuổi.",
    items: ["Đo trục nhãn cầu", "Lộ trình theo dõi", "Tư vấn Ortho-K", "Tái khám định kỳ"],
  },
  {
    icon: Sun,
    title: "Điều trị khô mắt",
    price: "300.000đ",
    desc: "Đánh giá chất lượng phim nước mắt và xây dựng phác đồ điều trị khô mắt mạn tính.",
    items: ["Đánh giá phim nước mắt", "Vệ sinh mi mắt", "Kê đơn điều trị", "Hướng dẫn chăm sóc"],
  },
  {
    icon: Stethoscope,
    title: "Bệnh lý võng mạc & đục thủy tinh thể",
    price: "Theo chỉ định",
    desc: "Chẩn đoán chuyên sâu và chuyển tuyến phẫu thuật khi cần, đồng hành theo dõi hậu phẫu.",
    items: ["Chụp đáy mắt", "Hội chẩn chuyên khoa", "Hỗ trợ chuyển tuyến", "Theo dõi hậu phẫu"],
  },
  {
    icon: Baby,
    title: "Khám mắt cho trẻ nhỏ",
    price: "200.000đ",
    desc: "Quy trình nhẹ nhàng, phù hợp trẻ từ 3 tuổi, phát hiện sớm nhược thị và lác mắt.",
    items: ["Kiểm tra vận nhãn", "Sàng lọc nhược thị", "Tư vấn phụ huynh", "Môi trường thân thiện trẻ em"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-paper-dim">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-[14px] font-medium text-teal">Dịch vụ</p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight text-navy-deep">
            Mỗi dịch vụ là một bước trong hành trình chăm sóc mắt của bạn.
          </h1>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-ink/65">
            Giá tham khảo áp dụng cho khám lần đầu, chưa bao gồm chi phí xét
            nghiệm hoặc thuốc điều trị phát sinh nếu có.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, price, desc, items }) => (
            <div key={title} className="flex flex-col bg-paper p-7">
              <Icon className="h-6 w-6 text-teal" strokeWidth={1.6} />
              <h2 className="mt-5 font-display text-lg font-semibold text-navy-deep">
                {title}
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/60">{desc}</p>
              <ul className="mt-5 space-y-1.5 text-[13px] text-ink/55">
                {items.map((item) => (
                  <li key={item} className="flex items-baseline gap-2">
                    <span className="h-1 w-1 shrink-0 translate-y-[-2px] rounded-full bg-amber" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5">
                <span className="font-display text-[15px] font-semibold text-navy-deep">
                  {price}
                </span>
                <Link
                  href="/lien-he"
                  className="text-[13px] font-medium text-navy-deep hover:text-teal"
                >
                  Đặt lịch →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
