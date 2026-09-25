import Link from "next/link";
import { Eye, ScanEye, Glasses, Stethoscope, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const SERVICES = [
  {
    icon: Eye,
    title: "Khám mắt tổng quát",
    desc: "Kiểm tra thị lực, đáy mắt và nhãn áp định kỳ để phát hiện sớm các vấn đề tiềm ẩn.",
  },
  {
    icon: Glasses,
    title: "Đo kính & khúc xạ",
    desc: "Đo độ chính xác bằng máy khúc xạ tự động, tư vấn tròng kính phù hợp với từng nghề nghiệp.",
  },
  {
    icon: ScanEye,
    title: "Điều trị bệnh lý mắt",
    desc: "Cận thị học đường, khô mắt, viêm kết mạc, đục thủy tinh thể và các bệnh lý võng mạc.",
  },
  {
    icon: Stethoscope,
    title: "Tư vấn & theo dõi dài hạn",
    desc: "Lộ trình chăm sóc riêng cho người tiểu đường, người cao tuổi và trẻ em đang phát triển thị lực.",
  },
];

const STEPS = [
  { n: "1", title: "Đặt lịch", desc: "Chọn khung giờ phù hợp qua điện thoại hoặc form liên hệ." },
  { n: "2", title: "Thăm khám", desc: "Bác sĩ chuyên khoa kiểm tra và trao đổi trực tiếp về tình trạng mắt." },
  { n: "3", title: "Kết luận", desc: "Nhận kết quả, đơn kính hoặc phác đồ điều trị ngay trong buổi khám." },
  { n: "4", title: "Theo dõi", desc: "Nhắc lịch tái khám và hỗ trợ tư vấn từ xa khi cần." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
          <div>
            <p className="text-[14px] font-medium text-teal">
              Phòng khám chuyên khoa mắt tại Hà Nội
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-navy-deep sm:text-5xl">
              Nhìn rõ hôm nay,
              <br />
              giữ gìn thị lực cho mai sau.
            </h1>
            <p className="mt-6 max-w-md text-[16px] leading-relaxed text-ink/65">
              Khôi Minh Eye Clinic đồng hành cùng bạn từ lần khám đầu tiên đến những năm
              tháng sau này, với đội ngũ bác sĩ tận tâm và trang thiết bị
              chẩn đoán hiện đại.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/lien-he"
                className="rounded-full bg-navy-deep px-6 py-3.5 text-[15px] font-medium text-paper transition-colors hover:bg-navy"
              >
                Đặt lịch khám
              </Link>
              <Link
                href="/dich-vu"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-navy-deep hover:text-teal"
              >
                Xem các dịch vụ
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <dl className="mt-14 flex gap-10 border-t border-ink/10 pt-8">
              <div>
                <dt className="font-display text-2xl font-semibold text-navy-deep">5 năm</dt>
                <dd className="mt-1 text-[13px] text-ink/55">hoạt động</dd>
              </div>
              <div>
                <dt className="font-display text-2xl font-semibold text-navy-deep">30.000+</dt>
                <dd className="mt-1 text-[13px] text-ink/55">lượt khám</dd>
              </div>
              <div>
                <dt className="font-display text-2xl font-semibold text-navy-deep">4.9/5</dt>
                <dd className="mt-1 text-[13px] text-ink/55">đánh giá</dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
            <div className="ring-grid absolute inset-0 rounded-full opacity-40" />
            <svg viewBox="0 0 400 400" className="iris-spin absolute inset-0 h-full w-full text-navy/25">
              <circle cx="200" cy="200" r="196" stroke="currentColor" strokeWidth="1" fill="none" strokeDasharray="1 9" />
            </svg>
            <svg viewBox="0 0 400 400" className="absolute inset-8 h-[calc(100%-4rem)] w-[calc(100%-4rem)] text-teal/40">
              <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="1.2" fill="none" />
            </svg>
            <div className="relative flex h-52 w-52 items-center justify-center rounded-full bg-navy-deep sm:h-64 sm:w-64">
              <div className="h-16 w-16 rounded-full bg-amber sm:h-20 sm:w-20" />
              <div className="absolute h-6 w-6 rounded-full bg-paper/90 sm:h-7 sm:w-7" style={{ top: "38%", left: "38%" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading
          title="Chăm sóc toàn diện cho đôi mắt"
          description="Từ khám định kỳ đến điều trị chuyên sâu, mỗi dịch vụ đều được thiết kế quanh nhu cầu thực tế của từng độ tuổi."
        />
        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="grid gap-4 py-7 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-8"
            >
              <Icon className="h-6 w-6 text-teal" strokeWidth={1.6} />
              <div>
                <h3 className="font-display text-lg font-semibold text-navy-deep">{title}</h3>
                <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-ink/60">{desc}</p>
              </div>
              <Link
                href="/dich-vu"
                className="hidden text-[14px] font-medium text-navy-deep hover:text-teal sm:inline-flex sm:items-center sm:gap-1"
              >
                Chi tiết <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-paper-dim">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading
            title="Quy trình đơn giản, rõ ràng"
            description="Bạn sẽ biết chính xác điều gì diễn ra ở mỗi bước, từ lúc đặt lịch đến khi nhận kết quả."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <div key={step.n} className="border-l-2 border-amber pl-5">
                <span className="font-display text-sm text-teal">{step.n}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-navy-deep">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink/60">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-2xl bg-navy-deep px-8 py-14 text-paper sm:px-16">
          <blockquote className="mx-auto max-w-2xl text-center font-display text-2xl font-medium leading-snug sm:text-3xl">
            &ldquo;Bác sĩ giải thích rất kỹ tình trạng khô mắt của mình, không
            vội vàng và cho lời khuyên thực tế thay vì kê đơn ngay.&rdquo;
          </blockquote>
          <p className="mt-6 text-center text-[14px] text-paper/60">
            Minh Anh — khách hàng từ 2022
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-ink/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-16 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-navy-deep sm:text-3xl">
              Sẵn sàng kiểm tra thị lực của bạn?
            </h2>
            <p className="mt-2 text-[15px] text-ink/60">
              Đặt lịch trong hôm nay, khám ngay trong tuần này.
            </p>
          </div>
          <Link
            href="/lien-he"
            className="whitespace-nowrap rounded-full bg-navy-deep px-6 py-3.5 text-[15px] font-medium text-paper transition-colors hover:bg-navy"
          >
            Đặt lịch khám
          </Link>
        </div>
      </section>
    </>
  );
}
